import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Stage, Layer, Image as KonvaImage, Text, Rect, Circle, Line, Arrow, Transformer, Star, RegularPolygon } from 'react-konva'
import jsPDF from 'jspdf'
import { 
  Image, 
  Type, 
  Square, 
  Circle as CircleIcon, 
  Download, 
  Trash2, 
  Move,
  Palette,
  Undo,
  Redo,
  Minus,
  ArrowRight,
  Zap,
  Triangle,
  PenTool
} from 'lucide-react'
import useImage from 'use-image'

// Types for board elements
interface BoardElement {
  id: string
  type: 'image' | 'text' | 'rect' | 'circle' | 'line' | 'arrow' | 'flexibleLine' | 'star' | 'triangle'
  x: number
  y: number
  x2?: number
  y2?: number
  width?: number
  height?: number
  radius?: number
  fill?: string
  stroke?: string
  strokeWidth?: number
  text?: string
  fontSize?: number
  fontFamily?: string
  imageUrl?: string
  rotation?: number
  points?: number[]
  numPoints?: number
  innerRadius?: number
  tension?: number
}

// Image component wrapper
const URLImage: React.FC<{
  element: BoardElement
  isSelected: boolean
  onSelect: () => void
  onChange: (newAttrs: Partial<BoardElement>) => void
}> = ({ element, isSelected, onSelect, onChange }) => {
  const [image] = useImage(element.imageUrl || '')
  const shapeRef = useRef<any>(null)
  const trRef = useRef<any>(null)

  useEffect(() => {
    if (isSelected && trRef.current && shapeRef.current) {
      trRef.current.nodes([shapeRef.current])
      trRef.current.getLayer()?.batchDraw()
    } else {
      trRef.current?.nodes([])
    }
  }, [isSelected])

  if (!image) return null

  return (
    <>
      <KonvaImage
        ref={shapeRef}
        image={image}
        x={element.x}
        y={element.y}
        width={element.width}
        height={element.height}
        rotation={element.rotation || 0}
        draggable
        onClick={onSelect}
        onTap={onSelect}
        onDragEnd={(e) => {
          onChange({
            x: e.target.x(),
            y: e.target.y(),
          })
        }}
        onTransformEnd={() => {
          const node = shapeRef.current
          if (!node) return
          
          const scaleX = node.scaleX()
          const scaleY = node.scaleY()

          node.scaleX(1)
          node.scaleY(1)

          onChange({
            x: node.x(),
            y: node.y(),
            width: Math.max(5, (element.width || 0) * scaleX),
            height: Math.max(5, (element.height || 0) * scaleY),
            rotation: node.rotation(),
          })
        }}
      />
      {isSelected && (
        <Transformer
          ref={trRef}
          boundBoxFunc={(oldBox, newBox) => {
            if (Math.abs(newBox.width) < 5 || Math.abs(newBox.height) < 5) {
              return oldBox
            }
            return newBox
          }}
        />
      )}
    </>
  )
}

// Text component
const TextElement: React.FC<{
  element: BoardElement
  isSelected: boolean
  onSelect: () => void
  onChange: (newAttrs: Partial<BoardElement>) => void
}> = ({ element, isSelected, onSelect, onChange }) => {
  const textRef = useRef<any>(null)
  const trRef = useRef<any>(null)

  useEffect(() => {
    if (isSelected && trRef.current && textRef.current) {
      trRef.current.nodes([textRef.current])
      trRef.current.getLayer()?.batchDraw()
    } else {
      trRef.current?.nodes([])
    }
  }, [isSelected])

  return (
    <>
      <Text
        ref={textRef}
        x={element.x}
        y={element.y}
        text={element.text || ''}
        fontSize={element.fontSize}
        fontFamily={element.fontFamily}
        fill={element.fill}
        draggable
        onClick={onSelect}
        onTap={onSelect}
        onDragEnd={(e) => {
          onChange({
            x: e.target.x(),
            y: e.target.y(),
          })
        }}
        onTransformEnd={() => {
          const node = textRef.current
          if (!node) return
          
          const scaleX = node.scaleX()
          onChange({
            x: node.x(),
            y: node.y(),
            fontSize: (element.fontSize || 24) * scaleX,
          })
          node.scaleX(1)
          node.scaleY(1)
        }}
      />
      {isSelected && (
        <Transformer
          ref={trRef}
          boundBoxFunc={(oldBox, newBox) => {
            if (Math.abs(newBox.width) < 5 || Math.abs(newBox.height) < 5) {
              return oldBox
            }
            return newBox
          }}
        />
      )}
    </>
  )
}

// Rectangle component
const RectElement: React.FC<{
  element: BoardElement
  isSelected: boolean
  onSelect: () => void
  onChange: (newAttrs: Partial<BoardElement>) => void
}> = ({ element, isSelected, onSelect, onChange }) => {
  const rectRef = useRef<any>(null)
  const trRef = useRef<any>(null)

  useEffect(() => {
    if (isSelected && trRef.current && rectRef.current) {
      trRef.current.nodes([rectRef.current])
      trRef.current.getLayer()?.batchDraw()
    } else {
      trRef.current?.nodes([])
    }
  }, [isSelected])

  return (
    <>
      <Rect
        ref={rectRef}
        x={element.x}
        y={element.y}
        width={element.width}
        height={element.height}
        fill={element.fill}
        draggable
        onClick={onSelect}
        onTap={onSelect}
        onDragEnd={(e) => {
          onChange({
            x: e.target.x(),
            y: e.target.y(),
          })
        }}
        onTransformEnd={() => {
          const node = rectRef.current
          if (!node) return
          
          const scaleX = node.scaleX()
          const scaleY = node.scaleY()

          node.scaleX(1)
          node.scaleY(1)

          onChange({
            x: node.x(),
            y: node.y(),
            width: Math.max(5, (element.width || 0) * scaleX),
            height: Math.max(5, (element.height || 0) * scaleY),
            rotation: node.rotation(),
          })
        }}
      />
      {isSelected && (
        <Transformer
          ref={trRef}
          boundBoxFunc={(oldBox, newBox) => {
            if (Math.abs(newBox.width) < 5 || Math.abs(newBox.height) < 5) {
              return oldBox
            }
            return newBox
          }}
        />
      )}
    </>
  )
}

// Circle component
const CircleElement: React.FC<{
  element: BoardElement
  isSelected: boolean
  onSelect: () => void
  onChange: (newAttrs: Partial<BoardElement>) => void
}> = ({ element, isSelected, onSelect, onChange }) => {
  const circleRef = useRef<any>(null)
  const trRef = useRef<any>(null)

  useEffect(() => {
    if (isSelected && trRef.current && circleRef.current) {
      trRef.current.nodes([circleRef.current])
      trRef.current.getLayer()?.batchDraw()
    } else {
      trRef.current?.nodes([])
    }
  }, [isSelected])

  return (
    <>
      <Circle
        ref={circleRef}
        x={element.x}
        y={element.y}
        radius={element.radius}
        fill={element.fill}
        draggable
        onClick={onSelect}
        onTap={onSelect}
        onDragEnd={(e) => {
          onChange({
            x: e.target.x(),
            y: e.target.y(),
          })
        }}
        onTransformEnd={() => {
          const node = circleRef.current
          if (!node) return
          
          const scaleX = node.scaleX()
          const scaleY = node.scaleY()

          node.scaleX(1)
          node.scaleY(1)

          const newRadius = Math.max(5, (element.radius || 0) * Math.min(scaleX, scaleY))
          onChange({
            x: node.x(),
            y: node.y(),
            radius: newRadius,
            rotation: node.rotation(),
          })
        }}
      />
      {isSelected && (
        <Transformer
          ref={trRef}
          boundBoxFunc={(oldBox, newBox) => {
            if (Math.abs(newBox.width) < 5 || Math.abs(newBox.height) < 5) {
              return oldBox
            }
            return newBox
          }}
        />
      )}
    </>
  )
}

// Line component
const LineElement: React.FC<{
  element: BoardElement
  isSelected: boolean
  onSelect: () => void
  onChange: (newAttrs: Partial<BoardElement>) => void
}> = ({ element, isSelected, onSelect, onChange }) => {
  const lineRef = useRef<any>(null)
  const trRef = useRef<any>(null)

  useEffect(() => {
    if (isSelected && trRef.current && lineRef.current) {
      trRef.current.nodes([lineRef.current])
      trRef.current.getLayer()?.batchDraw()
    } else {
      trRef.current?.nodes([])
    }
  }, [isSelected])

  return (
    <>
      <Line
        ref={lineRef}
        points={[element.x, element.y, element.x2 || element.x + 100, element.y2 || element.y]}
        stroke={element.stroke || element.fill || '#000000'}
        strokeWidth={element.strokeWidth || 2}
        draggable
        onClick={onSelect}
        onTap={onSelect}
        onDragEnd={(e) => {
          const dx = e.target.x() - element.x
          const dy = e.target.y() - element.y
          onChange({
            x: element.x + dx,
            y: element.y + dy,
            x2: (element.x2 || element.x + 100) + dx,
            y2: (element.y2 || element.y) + dy,
          })
        }}
      />
      {isSelected && (
        <Transformer
          ref={trRef}
          boundBoxFunc={(oldBox, newBox) => {
            if (Math.abs(newBox.width) < 5 || Math.abs(newBox.height) < 5) {
              return oldBox
            }
            return newBox
          }}
        />
      )}
    </>
  )
}

// Arrow component
const ArrowElement: React.FC<{
  element: BoardElement
  isSelected: boolean
  onSelect: () => void
  onChange: (newAttrs: Partial<BoardElement>) => void
}> = ({ element, isSelected, onSelect, onChange }) => {
  const arrowRef = useRef<any>(null)
  const trRef = useRef<any>(null)

  useEffect(() => {
    if (isSelected && trRef.current && arrowRef.current) {
      trRef.current.nodes([arrowRef.current])
      trRef.current.getLayer()?.batchDraw()
    } else {
      trRef.current?.nodes([])
    }
  }, [isSelected])

  return (
    <>
      <Arrow
        ref={arrowRef}
        points={[element.x, element.y, element.x2 || element.x + 100, element.y2 || element.y]}
        stroke={element.stroke || element.fill || '#000000'}
        strokeWidth={element.strokeWidth || 3}
        fill={element.stroke || element.fill || '#000000'}
        pointerLength={10}
        pointerWidth={10}
        draggable
        onClick={onSelect}
        onTap={onSelect}
        onDragEnd={(e) => {
          const dx = e.target.x() - element.x
          const dy = e.target.y() - element.y
          onChange({
            x: element.x + dx,
            y: element.y + dy,
            x2: (element.x2 || element.x + 100) + dx,
            y2: (element.y2 || element.y) + dy,
          })
        }}
      />
      {isSelected && (
        <Transformer
          ref={trRef}
          boundBoxFunc={(oldBox, newBox) => {
            if (Math.abs(newBox.width) < 5 || Math.abs(newBox.height) < 5) {
              return oldBox
            }
            return newBox
          }}
        />
      )}
    </>
  )
}

// Flexible Line (Bezier curve) component
const FlexibleLineElement: React.FC<{
  element: BoardElement
  isSelected: boolean
  onSelect: () => void
  onChange: (newAttrs: Partial<BoardElement>) => void
}> = ({ element, isSelected, onSelect, onChange }) => {
  const lineRef = useRef<any>(null)
  const trRef = useRef<any>(null)

  useEffect(() => {
    if (isSelected && trRef.current && lineRef.current) {
      trRef.current.nodes([lineRef.current])
      trRef.current.getLayer()?.batchDraw()
    } else {
      trRef.current?.nodes([])
    }
  }, [isSelected])

  // Create bezier curve points
  const points = element.points || [
    element.x, element.y,
    element.x + 50, element.y - 30,
    element.x + 100, element.y + 30,
    element.x + 150, element.y
  ]

  return (
    <>
      <Line
        ref={lineRef}
        points={points}
        stroke={element.stroke || element.fill || '#000000'}
        strokeWidth={element.strokeWidth || 2}
        tension={element.tension !== undefined ? element.tension : 0.5}
        lineCap="round"
        lineJoin="round"
        draggable
        onClick={onSelect}
        onTap={onSelect}
        onDragEnd={(e) => {
          const dx = e.target.x() - element.x
          const dy = e.target.y() - element.y
          const newPoints = points.map((p, i) => {
            if (i % 2 === 0) return p + dx // x coordinates
            return p + dy // y coordinates
          })
          onChange({
            x: element.x + dx,
            y: element.y + dy,
            points: newPoints,
          })
        }}
      />
      {isSelected && (
        <Transformer
          ref={trRef}
          boundBoxFunc={(oldBox, newBox) => {
            if (Math.abs(newBox.width) < 5 || Math.abs(newBox.height) < 5) {
              return oldBox
            }
            return newBox
          }}
        />
      )}
    </>
  )
}

// Star component
const StarElement: React.FC<{
  element: BoardElement
  isSelected: boolean
  onSelect: () => void
  onChange: (newAttrs: Partial<BoardElement>) => void
}> = ({ element, isSelected, onSelect, onChange }) => {
  const starRef = useRef<any>(null)
  const trRef = useRef<any>(null)

  useEffect(() => {
    if (isSelected && trRef.current && starRef.current) {
      trRef.current.nodes([starRef.current])
      trRef.current.getLayer()?.batchDraw()
    } else {
      trRef.current?.nodes([])
    }
  }, [isSelected])

  return (
    <>
      <Star
        ref={starRef}
        x={element.x}
        y={element.y}
        numPoints={element.numPoints || 5}
        innerRadius={element.innerRadius || 20}
        outerRadius={element.radius || 40}
        fill={element.fill || '#FFD700'}
        stroke={element.stroke}
        strokeWidth={element.strokeWidth || 0}
        draggable
        onClick={onSelect}
        onTap={onSelect}
        onDragEnd={(e) => {
          onChange({
            x: e.target.x(),
            y: e.target.y(),
          })
        }}
        onTransformEnd={() => {
          const node = starRef.current
          if (!node) return
          
          const scaleX = node.scaleX()
          const scaleY = node.scaleY()

          node.scaleX(1)
          node.scaleY(1)

          const newRadius = Math.max(5, (element.radius || 40) * Math.min(scaleX, scaleY))
          const newInnerRadius = Math.max(2, (element.innerRadius || 20) * Math.min(scaleX, scaleY))
          onChange({
            x: node.x(),
            y: node.y(),
            radius: newRadius,
            innerRadius: newInnerRadius,
            rotation: node.rotation(),
          })
        }}
      />
      {isSelected && (
        <Transformer
          ref={trRef}
          boundBoxFunc={(oldBox, newBox) => {
            if (Math.abs(newBox.width) < 5 || Math.abs(newBox.height) < 5) {
              return oldBox
            }
            return newBox
          }}
        />
      )}
    </>
  )
}

// Triangle component
const TriangleElement: React.FC<{
  element: BoardElement
  isSelected: boolean
  onSelect: () => void
  onChange: (newAttrs: Partial<BoardElement>) => void
}> = ({ element, isSelected, onSelect, onChange }) => {
  const triangleRef = useRef<any>(null)
  const trRef = useRef<any>(null)

  useEffect(() => {
    if (isSelected && trRef.current && triangleRef.current) {
      trRef.current.nodes([triangleRef.current])
      trRef.current.getLayer()?.batchDraw()
    } else {
      trRef.current?.nodes([])
    }
  }, [isSelected])

  return (
    <>
      <RegularPolygon
        ref={triangleRef}
        x={element.x}
        y={element.y}
        sides={3}
        radius={element.radius || 50}
        fill={element.fill || '#000000'}
        stroke={element.stroke}
        strokeWidth={element.strokeWidth || 0}
        draggable
        onClick={onSelect}
        onTap={onSelect}
        onDragEnd={(e) => {
          onChange({
            x: e.target.x(),
            y: e.target.y(),
          })
        }}
        onTransformEnd={() => {
          const node = triangleRef.current
          if (!node) return
          
          const scaleX = node.scaleX()
          const scaleY = node.scaleY()

          node.scaleX(1)
          node.scaleY(1)

          const newRadius = Math.max(5, (element.radius || 50) * Math.min(scaleX, scaleY))
          onChange({
            x: node.x(),
            y: node.y(),
            radius: newRadius,
            rotation: node.rotation(),
          })
        }}
      />
      {isSelected && (
        <Transformer
          ref={trRef}
          boundBoxFunc={(oldBox, newBox) => {
            if (Math.abs(newBox.width) < 5 || Math.abs(newBox.height) < 5) {
              return oldBox
            }
            return newBox
          }}
        />
      )}
    </>
  )
}

const Create: React.FC = () => {
  const [elements, setElements] = useState<BoardElement[]>([])
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [tool, setTool] = useState<'select' | 'image' | 'text' | 'rect' | 'circle' | 'line' | 'arrow' | 'flexibleLine' | 'star' | 'triangle'>('select')
  const [textValue, setTextValue] = useState('')
  const [fillColor, setFillColor] = useState('#000000')
  const [fontSize, setFontSize] = useState(24)
  const [history, setHistory] = useState<BoardElement[][]>([[]])
  const [historyIndex, setHistoryIndex] = useState(0)
  const stageRef = useRef<any>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const canvasWidth = 800
  const canvasHeight = 1000

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  // Save to history
  const saveToHistory = (newElements: BoardElement[]) => {
    const newHistory = history.slice(0, historyIndex + 1)
    newHistory.push(JSON.parse(JSON.stringify(newElements)))
    setHistory(newHistory)
    setHistoryIndex(newHistory.length - 1)
    // Limit history to 50 items
    if (newHistory.length > 50) {
      setHistory(newHistory.slice(-50))
      setHistoryIndex(49)
    }
  }

  // Undo/Redo
  const handleUndo = () => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1
      setHistoryIndex(newIndex)
      setElements(JSON.parse(JSON.stringify(history[newIndex])))
    }
  }

  const handleRedo = () => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1
      setHistoryIndex(newIndex)
      setElements(JSON.parse(JSON.stringify(history[newIndex])))
    }
  }

  // Add element
  const addElement = (type: BoardElement['type'], attrs?: Partial<BoardElement>) => {
    const newElement: BoardElement = {
      id: Date.now().toString(),
      type,
      x: canvasWidth / 2,
      y: canvasHeight / 2,
      fill: fillColor,
      fontSize,
      fontFamily: 'Arial',
      ...attrs,
    }

    if (type === 'rect') {
      newElement.width = 200
      newElement.height = 100
    } else if (type === 'circle') {
      newElement.radius = 50
    } else if (type === 'text') {
      newElement.text = textValue || 'New Text'
      newElement.width = 200
      newElement.height = 50
    } else if (type === 'line') {
      newElement.x2 = newElement.x + 100
      newElement.y2 = newElement.y
      newElement.stroke = fillColor
      newElement.strokeWidth = 2
    } else if (type === 'arrow') {
      newElement.x2 = newElement.x + 100
      newElement.y2 = newElement.y
      newElement.stroke = fillColor
      newElement.strokeWidth = 3
    } else if (type === 'flexibleLine') {
      newElement.points = [
        newElement.x, newElement.y,
        newElement.x + 50, newElement.y - 30,
        newElement.x + 100, newElement.y + 30,
        newElement.x + 150, newElement.y
      ]
      newElement.stroke = fillColor
      newElement.strokeWidth = 2
      newElement.tension = 0.5
    } else if (type === 'star') {
      newElement.radius = 40
      newElement.innerRadius = 20
      newElement.numPoints = 5
      newElement.fill = fillColor
    } else if (type === 'triangle') {
      newElement.radius = 50
      newElement.fill = fillColor
    }

    const newElements = [...elements, newElement]
    setElements(newElements)
    setSelectedId(newElement.id)
    saveToHistory(newElements)
  }

  // Handle image upload
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const url = URL.createObjectURL(file)
      addElement('image', {
        imageUrl: url,
        width: 200,
        height: 200,
      })
    }
  }

  // Delete selected element
  const handleDelete = () => {
    if (selectedId) {
      const newElements = elements.filter((el) => el.id !== selectedId)
      setElements(newElements)
      setSelectedId(null)
      saveToHistory(newElements)
    }
  }

  // Update element
  const handleElementChange = (id: string, newAttrs: Partial<BoardElement>) => {
    const newElements = elements.map((el) =>
      el.id === id ? { ...el, ...newAttrs } : el
    )
    setElements(newElements)
    saveToHistory(newElements)
  }

  // Handle stage click (deselect)
  const handleStageClick = (e: any) => {
    const clickedOnEmpty = e.target === e.target.getStage()
    if (clickedOnEmpty) {
      setSelectedId(null)
    }
  }

  // Export canvas as PNG
  const handleExportPNG = () => {
    if (stageRef.current) {
      // Get the stage and create a high-quality export
      const stage = stageRef.current
      const dataURL = stage.toDataURL({
        pixelRatio: 2, // Higher quality
        mimeType: 'image/png',
        quality: 1.0,
      })
      
      // Create download link
      const link = document.createElement('a')
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-')
      link.download = `board-design-${timestamp}.png`
      link.href = dataURL
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    }
  }

  // Export canvas as PDF
  const handleExportPDF = () => {
    if (stageRef.current) {
      const stage = stageRef.current
      const dataURL = stage.toDataURL({
        pixelRatio: 2,
        mimeType: 'image/png',
        quality: 1.0,
      })

      // Calculate dimensions in mm (A4 ratio)
      const mmToPx = 3.7795275591 // 1mm = 3.7795275591px at 96dpi
      const maxWidth = 210 // A4 width in mm
      const maxHeight = 297 // A4 height in mm
      
      let pdfWidth = canvasWidth / mmToPx
      let pdfHeight = canvasHeight / mmToPx
      
      // Scale to fit A4 if needed
      const widthRatio = maxWidth / pdfWidth
      const heightRatio = maxHeight / pdfHeight
      const ratio = Math.min(widthRatio, heightRatio, 1) // Don't scale up
      
      pdfWidth = pdfWidth * ratio
      pdfHeight = pdfHeight * ratio

      // Create PDF
      const pdf = new jsPDF({
        orientation: pdfHeight > pdfWidth ? 'portrait' : 'landscape',
        unit: 'mm',
        format: [pdfWidth, pdfHeight]
      })

      // Add image to PDF
      pdf.addImage(dataURL, 'PNG', 0, 0, pdfWidth, pdfHeight)
      
      // Save PDF
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-')
      pdf.save(`board-design-${timestamp}.pdf`)
    }
  }

  const selectedElement = elements.find((el) => el.id === selectedId)

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 to-neutral-100 pt-20 md:pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-stone-900 mb-2">
            Create Your Board
          </h1>
          <p className="text-stone-600">
            Design and customize your vision board with images, text, and shapes
          </p>
        </motion.div>

        {/* Shape Tools - Top Horizontal */}
        <div className="mb-6">
          <div className="bg-white rounded-2xl shadow-lg p-4 border border-stone-200">
            <h3 className="font-semibold text-stone-900 mb-3">Shapes</h3>
            <div className="flex flex-wrap gap-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setTool('select')}
                className={`p-3 rounded-lg border-2 transition-all ${
                  tool === 'select'
                    ? 'border-stone-900 bg-stone-50'
                    : 'border-stone-200 hover:border-stone-300'
                }`}
              >
                <Move className="w-5 h-5 mx-auto text-stone-700" />
                <span className="text-xs mt-1 block text-stone-600">Select</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => fileInputRef.current?.click()}
                className="p-3 rounded-lg border-2 border-stone-200 hover:border-stone-300 transition-all"
              >
                <Image className="w-5 h-5 mx-auto text-stone-700" />
                <span className="text-xs mt-1 block text-stone-600">Image</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => addElement('text')}
                className="p-3 rounded-lg border-2 border-stone-200 hover:border-stone-300 transition-all"
              >
                <Type className="w-5 h-5 mx-auto text-stone-700" />
                <span className="text-xs mt-1 block text-stone-600">Text</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => addElement('rect')}
                className="p-3 rounded-lg border-2 border-stone-200 hover:border-stone-300 transition-all"
              >
                <Square className="w-5 h-5 mx-auto text-stone-700" />
                <span className="text-xs mt-1 block text-stone-600">Rectangle</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => addElement('circle')}
                className="p-3 rounded-lg border-2 border-stone-200 hover:border-stone-300 transition-all"
              >
                <CircleIcon className="w-5 h-5 mx-auto text-stone-700" />
                <span className="text-xs mt-1 block text-stone-600">Circle</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => addElement('line')}
                className="p-3 rounded-lg border-2 border-stone-200 hover:border-stone-300 transition-all"
              >
                <Minus className="w-5 h-5 mx-auto text-stone-700" />
                <span className="text-xs mt-1 block text-stone-600">Line</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => addElement('arrow')}
                className="p-3 rounded-lg border-2 border-stone-200 hover:border-stone-300 transition-all"
              >
                <ArrowRight className="w-5 h-5 mx-auto text-stone-700" />
                <span className="text-xs mt-1 block text-stone-600">Arrow</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => addElement('flexibleLine')}
                className="p-3 rounded-lg border-2 border-stone-200 hover:border-stone-300 transition-all"
              >
                <PenTool className="w-5 h-5 mx-auto text-stone-700" />
                <span className="text-xs mt-1 block text-stone-600">Curve</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => addElement('star')}
                className="p-3 rounded-lg border-2 border-stone-200 hover:border-stone-300 transition-all"
              >
                <Zap className="w-5 h-5 mx-auto text-stone-700" />
                <span className="text-xs mt-1 block text-stone-600">Star</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => addElement('triangle')}
                className="p-3 rounded-lg border-2 border-stone-200 hover:border-stone-300 transition-all"
              >
                <Triangle className="w-5 h-5 mx-auto text-stone-700" />
                <span className="text-xs mt-1 block text-stone-600">Triangle</span>
              </motion.button>
            </div>
          </div>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="hidden"
        />

        {/* Main Content Area: Canvas and Properties */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6 mb-6">
          {/* Canvas Area - Middle */}
          <div className="lg:col-span-9">
            <div className="bg-white rounded-2xl shadow-lg p-4 md:p-6 border border-stone-200">
              <div className="flex justify-center items-center bg-stone-100 rounded-lg p-2 md:p-4 overflow-auto max-h-[80vh]">
                <div className="scale-75 md:scale-100 origin-top">
                  <Stage
                    ref={stageRef}
                    width={canvasWidth}
                    height={canvasHeight}
                    onClick={handleStageClick}
                    onTap={handleStageClick}
                    style={{ backgroundColor: 'white', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}
                  >
                  <Layer>
                    {elements.map((element) => {
                      const isSelected = element.id === selectedId

                      if (element.type === 'image') {
                        return (
                          <URLImage
                            key={element.id}
                            element={element}
                            isSelected={isSelected}
                            onSelect={() => setSelectedId(element.id)}
                            onChange={(newAttrs) => handleElementChange(element.id, newAttrs)}
                          />
                        )
                      }

                      if (element.type === 'text') {
                        return (
                          <TextElement
                            key={element.id}
                            element={element}
                            isSelected={isSelected}
                            onSelect={() => setSelectedId(element.id)}
                            onChange={(newAttrs) => handleElementChange(element.id, newAttrs)}
                          />
                        )
                      }

                      if (element.type === 'rect') {
                        return (
                          <RectElement
                            key={element.id}
                            element={element}
                            isSelected={isSelected}
                            onSelect={() => setSelectedId(element.id)}
                            onChange={(newAttrs) => handleElementChange(element.id, newAttrs)}
                          />
                        )
                      }

                      if (element.type === 'circle') {
                        return (
                          <CircleElement
                            key={element.id}
                            element={element}
                            isSelected={isSelected}
                            onSelect={() => setSelectedId(element.id)}
                            onChange={(newAttrs) => handleElementChange(element.id, newAttrs)}
                          />
                        )
                      }

                      if (element.type === 'line') {
                        return (
                          <LineElement
                            key={element.id}
                            element={element}
                            isSelected={isSelected}
                            onSelect={() => setSelectedId(element.id)}
                            onChange={(newAttrs) => handleElementChange(element.id, newAttrs)}
                          />
                        )
                      }

                      if (element.type === 'arrow') {
                        return (
                          <ArrowElement
                            key={element.id}
                            element={element}
                            isSelected={isSelected}
                            onSelect={() => setSelectedId(element.id)}
                            onChange={(newAttrs) => handleElementChange(element.id, newAttrs)}
                          />
                        )
                      }

                      if (element.type === 'flexibleLine') {
                        return (
                          <FlexibleLineElement
                            key={element.id}
                            element={element}
                            isSelected={isSelected}
                            onSelect={() => setSelectedId(element.id)}
                            onChange={(newAttrs) => handleElementChange(element.id, newAttrs)}
                          />
                        )
                      }

                      if (element.type === 'star') {
                        return (
                          <StarElement
                            key={element.id}
                            element={element}
                            isSelected={isSelected}
                            onSelect={() => setSelectedId(element.id)}
                            onChange={(newAttrs) => handleElementChange(element.id, newAttrs)}
                          />
                        )
                      }

                      if (element.type === 'triangle') {
                        return (
                          <TriangleElement
                            key={element.id}
                            element={element}
                            isSelected={isSelected}
                            onSelect={() => setSelectedId(element.id)}
                            onChange={(newAttrs) => handleElementChange(element.id, newAttrs)}
                          />
                        )
                      }

                      return null
                    })}
                  </Layer>
                </Stage>
                </div>
              </div>
            </div>
          </div>

          {/* Properties Panel - Right Sidebar */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-lg p-4 border border-stone-200 space-y-4">
              <h3 className="font-semibold text-stone-900 mb-3">Properties</h3>

              {selectedElement ? (
                <>
                  {/* Color Picker */}
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">
                      <Palette className="w-4 h-4 inline mr-1" />
                      Color
                    </label>
                    <input
                      type="color"
                      value={selectedElement.fill || selectedElement.stroke || '#000000'}
                      onChange={(e) => {
                        const color = e.target.value
                        if (selectedElement.type === 'line' || selectedElement.type === 'arrow' || selectedElement.type === 'flexibleLine') {
                          handleElementChange(selectedElement.id, { stroke: color })
                        } else {
                          handleElementChange(selectedElement.id, { fill: color })
                        }
                        setFillColor(color)
                      }}
                      className="w-full h-10 rounded-lg border-2 border-stone-200 cursor-pointer"
                    />
                  </div>

                  {/* Stroke Width (for lines and arrows) */}
                  {(selectedElement.type === 'line' || selectedElement.type === 'arrow' || selectedElement.type === 'flexibleLine') && (
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2">
                        Stroke Width
                      </label>
                      <input
                        type="number"
                        value={selectedElement.strokeWidth || 2}
                        onChange={(e) => {
                          const width = parseInt(e.target.value) || 2
                          handleElementChange(selectedElement.id, { strokeWidth: width })
                        }}
                        className="w-full px-3 py-2 border-2 border-stone-200 rounded-lg focus:border-stone-400 focus:outline-none"
                        min="1"
                        max="20"
                      />
                    </div>
                  )}

                  {/* Curve Flexibility (for flexible lines) */}
                  {selectedElement.type === 'flexibleLine' && (
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2">
                        Curve Flexibility
                      </label>
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.1"
                        value={selectedElement.tension !== undefined ? selectedElement.tension : 0.5}
                        onChange={(e) => {
                          const tension = parseFloat(e.target.value)
                          handleElementChange(selectedElement.id, { tension })
                        }}
                        className="w-full h-2 bg-stone-200 rounded-lg appearance-none cursor-pointer"
                        style={{
                          background: `linear-gradient(to right, #d4d4d4 0%, #d4d4d4 ${((selectedElement.tension !== undefined ? selectedElement.tension : 0.5) * 100)}%, #e5e5e5 ${((selectedElement.tension !== undefined ? selectedElement.tension : 0.5) * 100)}%, #e5e5e5 100%)`
                        }}
                      />
                      <div className="flex justify-between text-xs text-stone-500 mt-1">
                        <span>Straight</span>
                        <span className="font-medium">{((selectedElement.tension !== undefined ? selectedElement.tension : 0.5) * 100).toFixed(0)}%</span>
                        <span>Curved</span>
                      </div>
                    </div>
                  )}

                  {/* Font Size (for text) */}
                  {selectedElement.type === 'text' && (
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2">
                        Font Size
                      </label>
                      <input
                        type="number"
                        value={selectedElement.fontSize || 24}
                        onChange={(e) => {
                          const size = parseInt(e.target.value) || 24
                          handleElementChange(selectedElement.id, { fontSize: size })
                          setFontSize(size)
                        }}
                        className="w-full px-3 py-2 border-2 border-stone-200 rounded-lg focus:border-stone-400 focus:outline-none"
                        min="12"
                        max="200"
                      />
                    </div>
                  )}

                  {/* Text Content */}
                  {selectedElement.type === 'text' && (
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2">
                        Text Content
                      </label>
                      <textarea
                        value={selectedElement.text || ''}
                        onChange={(e) => {
                          handleElementChange(selectedElement.id, { text: e.target.value })
                          setTextValue(e.target.value)
                        }}
                        className="w-full px-3 py-2 border-2 border-stone-200 rounded-lg focus:border-stone-400 focus:outline-none resize-none"
                        rows={3}
                      />
                    </div>
                  )}

                  {/* Element Info */}
                  <div className="pt-4 border-t border-stone-200">
                    <p className="text-xs text-stone-500">
                      Type: <span className="font-medium capitalize">{selectedElement.type}</span>
                    </p>
                    <p className="text-xs text-stone-500 mt-1">
                      Position: ({Math.round(selectedElement.x)}, {Math.round(selectedElement.y)})
                    </p>
                  </div>
                </>
              ) : (
                <p className="text-sm text-stone-500 text-center py-8">
                  Select an element to edit its properties
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Action Buttons - Bottom Horizontal */}
        <div className="mt-6">
          <div className="bg-white rounded-2xl shadow-lg p-4 border border-stone-200">
            <div className="flex flex-wrap gap-3 justify-center items-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleUndo}
                disabled={historyIndex <= 0}
                className="px-6 py-2 bg-stone-100 text-stone-700 rounded-lg font-medium hover:bg-stone-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <Undo size={18} />
                Undo
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleRedo}
                disabled={historyIndex >= history.length - 1}
                className="px-6 py-2 bg-stone-100 text-stone-700 rounded-lg font-medium hover:bg-stone-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <Redo size={18} />
                Redo
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleDelete}
                disabled={!selectedId}
                className="px-6 py-2 bg-red-100 text-red-700 rounded-lg font-medium hover:bg-red-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <Trash2 size={18} />
                Delete
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleExportPNG}
                className="px-6 py-2 bg-stone-900 text-white rounded-lg font-medium hover:bg-stone-800 transition-all flex items-center gap-2"
              >
                <Download size={18} />
                Export PNG
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleExportPDF}
                className="px-6 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-all flex items-center gap-2"
              >
                <Download size={18} />
                Export PDF
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Create

