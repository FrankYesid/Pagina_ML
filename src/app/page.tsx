'use client'

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Brain, Target, Users, BarChart3, Code, BookOpen } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="text-center mb-8 md:mb-12">
          <h1 className="text-3xl md:text-5xl font-bold text-[#2D89EF] mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Modelos Supervisados y No Supervisados
          </h1>
          <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto" style={{ fontFamily: 'Open Sans, sans-serif' }}>
            Guía interactiva para entender los principales enfoques del Aprendizaje Automático
          </p>
        </header>

        {/* Navigation Tabs */}
        <Tabs defaultValue="inicio" className="w-full">
          <TabsList className="grid w-full grid-cols-5 mb-8 bg-white shadow-lg">
            <TabsTrigger value="inicio" className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              <span className="hidden sm:inline">Inicio</span>
            </TabsTrigger>
            <TabsTrigger value="supervisado" className="flex items-center gap-2">
              <Target className="w-4 h-4" />
              <span className="hidden sm:inline">Supervisado</span>
            </TabsTrigger>
            <TabsTrigger value="no-supervisado" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              <span className="hidden sm:inline">No Supervisado</span>
            </TabsTrigger>
            <TabsTrigger value="metricas" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              <span className="hidden sm:inline">Métricas</span>
            </TabsTrigger>
            <TabsTrigger value="ejemplos" className="flex items-center gap-2">
              <Code className="w-4 h-4" />
              <span className="hidden sm:inline">Ejemplos</span>
            </TabsTrigger>
          </TabsList>

          {/* Home Section */}
          <TabsContent value="inicio" className="space-y-6">
            <Card className="bg-white shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-[#2D89EF]">
                  <Brain className="w-6 h-6" />
                  Introducción al Machine Learning
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                <p className="text-gray-700 leading-relaxed">
                  El <strong>Machine Learning</strong> (Aprendizaje Automático) es una rama de la inteligencia artificial 
                  que permite a los sistemas aprender y mejorar a partir de la experiencia sin ser programados explícitamente. 
                  Se divide principalmente en dos grandes enfoques:
                </p>
                
                <div className="grid md:grid-cols-2 gap-6 mt-6">
                  <Card className="border-l-4 border-l-[#2D89EF]">
                    <CardHeader>
                      <CardTitle className="text-lg text-[#2D89EF]">Aprendizaje Supervisado</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-700">
                        En este enfoque, el modelo se entrena con <strong>datos etiquetados</strong>, 
                        donde cada ejemplo de entrenamiento incluye la respuesta correcta. El objetivo es aprender 
                        una función que mapee las entradas a las salidas deseadas.
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        <Badge variant="secondary">Datos etiquetados</Badge>
                        <Badge variant="secondary">Predicción</Badge>
                        <Badge variant="secondary">Clasificación</Badge>
                        <Badge variant="secondary">Regresión</Badge>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-l-4 border-l-[#FFB800]">
                    <CardHeader>
                      <CardTitle className="text-lg text-[#FFB800]">Aprendizaje No Supervisado</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-700">
                        En este caso, el modelo trabaja con <strong>datos sin etiquetas</strong> y busca 
                        encontrar patrones, estructuras o relaciones ocultas en los datos. El objetivo es descubrir 
                        la estructura intrínseca de los datos.
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        <Badge variant="secondary">Datos sin etiquetas</Badge>
                        <Badge variant="secondary">Patrones</Badge>
                        <Badge variant="secondary">Clustering</Badge>
                        <Badge variant="secondary">Reducción dimensional</Badge>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card className="bg-[#ECECEC] mt-6">
                  <CardHeader>
                    <CardTitle className="text-lg">¿Cuándo usar cada enfoque?</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold text-[#2D89EF] mb-2">Usa Aprendizaje Supervisado cuando:</h4>
                        <ul className="list-disc list-inside text-gray-700 space-y-1">
                          <li>Tienes datos etiquetados disponibles</li>
                          <li>Quieres predecir un resultado específico</li>
                          <li>Conoces las categorías o valores objetivo</li>
                          <li>Buscas clasificar o estimar valores numéricos</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-[#FFB800] mb-2">Usa Aprendizaje No Supervisado cuando:</h4>
                        <ul className="list-disc list-inside text-gray-700 space-y-1">
                          <li>No tienes etiquetas en tus datos</li>
                          <li>Quieres descubrir patrones ocultos</li>
                          <li>Buscas agrupar datos similares</li>
                          <li>Necesitas reducir la dimensionalidad</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Supervised Models Section */}
          <TabsContent value="supervisado" className="space-y-6">
            <Card className="bg-white shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-[#2D89EF]">
                  <Target className="w-6 h-6" />
                  Modelos de Aprendizaje Supervisado
                </CardTitle>
                <CardDescription>
                  Los modelos supervisados utilizan datos con etiquetas conocidas para aprender a hacer predicciones
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Classification */}
                  <Card className="border-t-4 border-t-[#2D89EF]">
                    <CardHeader>
                      <CardTitle className="text-xl text-[#2D89EF]">Clasificación</CardTitle>
                      <CardDescription>
                        Predecir categorías o clases discretas
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-gray-700">
                        Los algoritmos de clasificación asignan datos a categorías predefinidas. 
                        Son útiles para problemas como detección de spam, diagnóstico médico, 
                        reconocimiento de imágenes, etc.
                      </p>
                      
                      <div className="space-y-3">
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                                <h5 className="font-semibold text-blue-800">Regresión Logística</h5>
                                <p className="text-sm text-gray-600">Modelo probabilístico para clasificación binaria</p>
                              </div>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Ideal para problemas de dos clases con interpretabilidad</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>

                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                                <h5 className="font-semibold text-blue-800">Árboles de Decisión</h5>
                                <p className="text-sm text-gray-600">Estructura jerárquica de decisiones</p>
                              </div>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Fácil de interpretar, maneja relaciones no lineales</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>

                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                                <h5 className="font-semibold text-blue-800">Random Forest</h5>
                                <p className="text-sm text-gray-600">Conjunto de múltiples árboles de decisión</p>
                              </div>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Reduce sobreajuste, mejora precisión y robustez</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>

                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                                <h5 className="font-semibold text-blue-800">SVM</h5>
                                <p className="text-sm text-gray-600">Máquinas de Vectores de Soporte</p>
                              </div>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Efectivo en espacios de alta dimensionalidad</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Regression */}
                  <Card className="border-t-4 border-t-[#2D89EF]">
                    <CardHeader>
                      <CardTitle className="text-xl text-[#2D89EF]">Regresión</CardTitle>
                      <CardDescription>
                        Predecir valores numéricos continuos
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-gray-700">
                        Los algoritmos de regresión predicen valores numéricos continuos. 
                        Son útiles para predecir precios, temperaturas, ventas, 
                        o cualquier variable cuantitativa.
                      </p>
                      
                      <div className="space-y-3">
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                                <h5 className="font-semibold text-blue-800">Regresión Lineal</h5>
                                <p className="text-sm text-gray-600">Modelo lineal básico</p>
                              </div>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Simple, interpretable, buen punto de partida</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>

                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                                <h5 className="font-semibold text-blue-800">Ridge</h5>
                                <p className="text-sm text-gray-600">Regresión con regularización L2</p>
                              </div>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Reduce multicolinealidad, previene sobreajuste</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>

                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                                <h5 className="font-semibold text-blue-800">Lasso</h5>
                                <p className="text-sm text-gray-600">Regresión con regularización L1</p>
                              </div>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Realiza selección de características automáticamente</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>

                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                                <h5 className="font-semibold text-blue-800">SVR</h5>
                                <p className="text-sm text-gray-600">Support Vector Regression</p>
                              </div>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Maneja relaciones no lineales eficazmente</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Process Flow */}
                <Card className="bg-[#ECECEC]">
                  <CardHeader>
                    <CardTitle>Proceso del Aprendizaje Supervisado</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8">
                      <div className="text-center">
                        <div className="w-16 h-16 bg-[#2D89EF] rounded-full flex items-center justify-center text-white font-bold mx-auto mb-2">
                          1
                        </div>
                        <p className="font-semibold">Datos</p>
                        <p className="text-sm text-gray-600">Recopilación y etiquetado</p>
                      </div>
                      <div className="text-2xl text-gray-400">→</div>
                      <div className="text-center">
                        <div className="w-16 h-16 bg-[#2D89EF] rounded-full flex items-center justify-center text-white font-bold mx-auto mb-2">
                          2
                        </div>
                        <p className="font-semibold">Entrenamiento</p>
                        <p className="text-sm text-gray-600">Aprendizaje del modelo</p>
                      </div>
                      <div className="text-2xl text-gray-400">→</div>
                      <div className="text-center">
                        <div className="w-16 h-16 bg-[#2D89EF] rounded-full flex items-center justify-center text-white font-bold mx-auto mb-2">
                          3
                        </div>
                        <p className="font-semibold">Predicción</p>
                        <p className="text-sm text-gray-600">Aplicación a nuevos datos</p>
                      </div>
                      <div className="text-2xl text-gray-400">→</div>
                      <div className="text-center">
                        <div className="w-16 h-16 bg-[#2D89EF] rounded-full flex items-center justify-center text-white font-bold mx-auto mb-2">
                          4
                        </div>
                        <p className="font-semibold">Evaluación</p>
                        <p className="text-sm text-gray-600">Medición del rendimiento</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Comparison Table */}
                <Card>
                  <CardHeader>
                    <CardTitle>Tabla Comparativa de Modelos Supervisados</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse border border-gray-300">
                        <thead>
                          <tr className="bg-[#2D89EF] text-white">
                            <th className="border border-gray-300 p-3 text-left">Modelo</th>
                            <th className="border border-gray-300 p-3 text-left">Tipo</th>
                            <th className="border border-gray-300 p-3 text-left">Ventajas</th>
                            <th className="border border-gray-300 p-3 text-left">Desventajas</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="border border-gray-300 p-3 font-semibold">Regresión Lineal</td>
                            <td className="border border-gray-300 p-3">Regresión</td>
                            <td className="border border-gray-300 p-3">Simple, interpretable</td>
                            <td className="border border-gray-300 p-3">Solo relaciones lineales</td>
                          </tr>
                          <tr className="bg-gray-50">
                            <td className="border border-gray-300 p-3 font-semibold">Random Forest</td>
                            <td className="border border-gray-300 p-3">Clasificación/Regresión</td>
                            <td className="border border-gray-300 p-3">Robusto, maneja no linealidad</td>
                            <td className="border border-gray-300 p-3">Menos interpretable</td>
                          </tr>
                          <tr>
                            <td className="border border-gray-300 p-3 font-semibold">SVM</td>
                            <td className="border border-gray-300 p-3">Clasificación/Regresión</td>
                            <td className="border border-gray-300 p-3">Efectivo en alta dimensión</td>
                            <td className="border border-gray-300 p-3">Computacionalmente intensivo</td>
                          </tr>
                          <tr className="bg-gray-50">
                            <td className="border border-gray-300 p-3 font-semibold">Árboles de Decisión</td>
                            <td className="border border-gray-300 p-3">Clasificación/Regresión</td>
                            <td className="border border-gray-300 p-3">Muy interpretable</td>
                            <td className="border border-gray-300 p-3">Propenso a sobreajuste</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Unsupervised Models Section */}
          <TabsContent value="no-supervisado" className="space-y-6">
            <Card className="bg-white shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-[#FFB800]">
                  <Users className="w-6 h-6" />
                  Modelos de Aprendizaje No Supervisado
                </CardTitle>
                <CardDescription>
                  Los modelos no supervisados trabajan sin etiquetas para descubrir patrones ocultos
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Clustering */}
                  <Card className="border-t-4 border-t-[#FFB800]">
                    <CardHeader>
                      <CardTitle className="text-xl text-[#FFB800]">Clustering</CardTitle>
                      <CardDescription>
                        Agrupar datos similares en clusters
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-gray-700">
                        El clustering agrupa datos similares basándose en sus características. 
                        Es útil para segmentación de clientes, agrupación de documentos, 
                        detección de anomalías, etc.
                      </p>
                      
                      <div className="space-y-3">
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                                <h5 className="font-semibold text-yellow-800">K-Means</h5>
                                <p className="text-sm text-gray-600">Agrupación por centroides</p>
                              </div>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Rápido, simple, requiere especificar número de clusters</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>

                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                                <h5 className="font-semibold text-yellow-800">DBSCAN</h5>
                                <p className="text-sm text-gray-600">Basado en densidad</p>
                              </div>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>No requiere número de clusters, maneja ruido</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>

                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                                <h5 className="font-semibold text-yellow-800">Mean Shift</h5>
                                <p className="text-sm text-gray-600">Desplazamiento de medias</p>
                              </div>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Automático, no requiere número de clusters</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>

                      <div className="mt-4 p-4 bg-gray-100 rounded-lg">
                        <h4 className="font-semibold mb-2">Visualización de Clusters</h4>
                        <div className="grid grid-cols-3 gap-2">
                          <div className="w-full h-20 bg-red-300 rounded flex items-center justify-center text-white font-bold">
                            Cluster 1
                          </div>
                          <div className="w-full h-20 bg-blue-300 rounded flex items-center justify-center text-white font-bold">
                            Cluster 2
                          </div>
                          <div className="w-full h-20 bg-green-300 rounded flex items-center justify-center text-white font-bold">
                            Cluster 3
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Dimensionality Reduction */}
                  <Card className="border-t-4 border-t-[#FFB800]">
                    <CardHeader>
                      <CardTitle className="text-xl text-[#FFB800]">Reducción de Dimensionalidad</CardTitle>
                      <CardDescription>
                        Reducir el número de características manteniendo información
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-gray-700">
                        La reducción de dimensionalidad disminuye el número de variables 
                        mientras preserva la información importante. Es útil para 
                        visualización, compresión de datos y mejorar el rendimiento.
                      </p>
                      
                      <div className="space-y-3">
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                                <h5 className="font-semibold text-yellow-800">PCA</h5>
                                <p className="text-sm text-gray-600">Análisis de Componentes Principales</p>
                              </div>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Lineal, maximiza varianza, interpretable</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>

                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                                <h5 className="font-semibold text-yellow-800">t-SNE</h5>
                                <p className="text-sm text-gray-600">t-Distributed Stochastic Neighbor Embedding</p>
                              </div>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>No lineal, excelente para visualización</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>

                      <div className="mt-4 p-4 bg-gray-100 rounded-lg">
                        <h4 className="font-semibold mb-2">Reducción Dimensional</h4>
                        <div className="flex items-center justify-between">
                          <div className="text-center">
                            <div className="w-16 h-16 bg-gray-400 rounded mb-1"></div>
                            <p className="text-xs">Alta Dim</p>
                          </div>
                          <div className="text-2xl">→</div>
                          <div className="text-center">
                            <div className="w-12 h-12 bg-gray-500 rounded mb-1"></div>
                            <p className="text-xs">Media Dim</p>
                          </div>
                          <div className="text-2xl">→</div>
                          <div className="text-center">
                            <div className="w-8 h-8 bg-gray-600 rounded mb-1"></div>
                            <p className="text-xs">Baja Dim</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Pattern Discovery */}
                <Card className="bg-[#ECECEC]">
                  <CardHeader>
                    <CardTitle>Cómo Descubren Patrones los Algoritmos</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="text-center">
                        <div className="w-20 h-20 bg-[#FFB800] rounded-full flex items-center justify-center text-white mx-auto mb-3">
                          <Users className="w-10 h-10" />
                        </div>
                        <h4 className="font-semibold mb-2">Similitud</h4>
                        <p className="text-sm text-gray-700">
                          Los algoritmos miden la similitud entre puntos de datos usando 
                          métricas como distancia euclidiana o coseno
                        </p>
                      </div>
                      <div className="text-center">
                        <div className="w-20 h-20 bg-[#FFB800] rounded-full flex items-center justify-center text-white mx-auto mb-3">
                          <Target className="w-10 h-10" />
                        </div>
                        <h4 className="font-semibold mb-2">Estructura</h4>
                        <p className="text-sm text-gray-700">
                          Identifican estructuras ocultas como grupos, jerarquías o 
                          relaciones no lineales en los datos
                        </p>
                      </div>
                      <div className="text-center">
                        <div className="w-20 h-20 bg-[#FFB800] rounded-full flex items-center justify-center text-white mx-auto mb-3">
                          <BarChart3 className="w-10 h-10" />
                        </div>
                        <h4 className="font-semibold mb-2">Optimización</h4>
                        <p className="text-sm text-gray-700">
                          Optimizan criterios como compacidad de clusters o varianza 
                          explicada para encontrar la mejor estructura
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Metrics Section */}
          <TabsContent value="metricas" className="space-y-6">
            <Card className="bg-white shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-[#2D89EF]">
                  <BarChart3 className="w-6 h-6" />
                  Métricas y Evaluación de Modelos
                </CardTitle>
                <CardDescription>
                  Cómo medir el rendimiento y calidad de los modelos de Machine Learning
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Classification Metrics */}
                  <Card className="border-t-4 border-t-[#2D89EF]">
                    <CardHeader>
                      <CardTitle className="text-xl text-[#2D89EF]">Métricas de Clasificación</CardTitle>
                      <CardDescription>
                        Evaluar modelos que predicen categorías
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                                <h5 className="font-semibold text-blue-800">Precisión (Precision)</h5>
                                <p className="text-sm text-gray-600">VP / (VP + FP)</p>
                              </div>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Proporción de predicciones positivas correctas</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>

                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                                <h5 className="font-semibold text-blue-800">Recall (Sensibilidad)</h5>
                                <p className="text-sm text-gray-600">VP / (VP + FN)</p>
                              </div>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Proporción de positivos reales detectados</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>

                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                                <h5 className="font-semibold text-blue-800">F1-Score</h5>
                                <p className="text-sm text-gray-600">2 × (Precisión × Recall) / (Precisión + Recall)</p>
                              </div>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Media armónica entre precisión y recall</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>

                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                                <h5 className="font-semibold text-blue-800">Matriz de Confusión</h5>
                                <p className="text-sm text-gray-600">Tabla de clasificación detallada</p>
                              </div>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Muestra VP, VN, FP, FN para cada clase</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>

                      <div className="mt-4 p-4 bg-gray-100 rounded-lg">
                        <h4 className="font-semibold mb-2">Ejemplo de Matriz de Confusión</h4>
                        <div className="grid grid-cols-3 gap-1 text-xs">
                          <div></div>
                          <div className="text-center font-semibold">Pred: +</div>
                          <div className="text-center font-semibold">Pred: -</div>
                          <div className="font-semibold">Real: +</div>
                          <div className="bg-green-200 p-2 text-center">85</div>
                          <div className="bg-red-200 p-2 text-center">15</div>
                          <div className="font-semibold">Real: -</div>
                          <div className="bg-red-200 p-2 text-center">10</div>
                          <div className="bg-green-200 p-2 text-center">90</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Regression Metrics */}
                  <Card className="border-t-4 border-t-[#2D89EF]">
                    <CardHeader>
                      <CardTitle className="text-xl text-[#2D89EF]">Métricas de Regresión</CardTitle>
                      <CardDescription>
                        Evaluar modelos que predicen valores numéricos
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                                <h5 className="font-semibold text-blue-800">MAE</h5>
                                <p className="text-sm text-gray-600">Error Absoluto Medio</p>
                              </div>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Media de errores absolutos, fácil de interpretar</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>

                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                                <h5 className="font-semibold text-blue-800">MSE</h5>
                                <p className="text-sm text-gray-600">Error Cuadrático Medio</p>
                              </div>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Penaliza errores grandes más fuertemente</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>

                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                                <h5 className="font-semibold text-blue-800">RMSE</h5>
                                <p className="text-sm text-gray-600">Raíz del Error Cuadrático Medio</p>
                              </div>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>En las mismas unidades que la variable objetivo</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>

                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger>
                              <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                                <h5 className="font-semibold text-blue-800">R²</h5>
                                <p className="text-sm text-gray-600">Coeficiente de Determinación</p>
                              </div>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Proporción de varianza explicada (0-1)</p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Clustering Metrics */}
                <Card className="border-t-4 border-t-[#FFB800]">
                  <CardHeader>
                    <CardTitle className="text-xl text-[#FFB800]">Métricas de Clustering</CardTitle>
                    <CardDescription>
                      Evaluar la calidad de agrupamientos sin etiquetas
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-3 gap-4">
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger>
                            <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                              <h5 className="font-semibold text-yellow-800 mb-2">Silhouette Score</h5>
                              <p className="text-sm text-gray-600">Mide qué tan similar es un objeto a su propio cluster</p>
                              <p className="text-xs text-gray-500 mt-2">Rango: -1 a 1 (mejor cerca de 1)</p>
                            </div>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Valores cercanos a 1 indican clusters bien definidos</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>

                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger>
                            <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                              <h5 className="font-semibold text-yellow-800 mb-2">Davies-Bouldin Index</h5>
                              <p className="text-sm text-gray-600">Mide la separación entre clusters</p>
                              <p className="text-xs text-gray-500 mt-2">Menor es mejor (cercano a 0)</p>
                            </div>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Valores bajos indican buena separación entre clusters</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>

                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger>
                            <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                              <h5 className="font-semibold text-yellow-800 mb-2">Calinski-Harabasz</h5>
                              <p className="text-sm text-gray-600">Relación dispersión entre/dentro clusters</p>
                              <p className="text-xs text-gray-500 mt-2">Mayor es mejor</p>
                            </div>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Valores altos indican clusters densos y bien separados</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Examples Section */}
          <TabsContent value="ejemplos" className="space-y-6">
            <Card className="bg-white shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-[#FFB800]">
                  <Code className="w-6 h-6" />
                  Ejemplos Prácticos
                </CardTitle>
                <CardDescription>
                  Implementación conceptual de modelos con pseudocódigo
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                <div className="grid md:grid-cols-2 gap-6">
                  {/* K-Means Example */}
                  <Card className="border-t-4 border-t-[#FFB800]">
                    <CardHeader>
                      <CardTitle className="text-lg text-[#FFB800]">K-Means - Clustering</CardTitle>
                      <CardDescription>
                        Algoritmo no supervisado para agrupamiento
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm overflow-x-auto">
                        <pre>{`# Algoritmo K-Means (pseudocódigo)
def k_means(datos, k):
    # 1. Inicializar centroides aleatorios
    centroides = seleccionar_aleatorios(datos, k)
    
    while True:
        # 2. Asignar cada punto al centroide más cercano
        clusters = {}
        for punto in datos:
            centroide_cercano = encontrar_mas_cercano(punto, centroides)
            clusters[centroide_cercano].append(punto)
        
        # 3. Recalcular centroides
        nuevos_centroides = []
        for cluster in clusters:
            nuevo_centroide = calcular_media(cluster)
            nuevos_centroides.append(nuevo_centroide)
        
        # 4. Verificar convergencia
        if centroides == nuevos_centroides:
            break
        centroides = nuevos_centroides
    
    return clusters, centroides`}</pre>
                      </div>
                      <div className="mt-4 space-y-2">
                        <h4 className="font-semibold">Aplicaciones:</h4>
                        <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                          <li>Segmentación de clientes</li>
                          <li>Agrupación de documentos</li>
                          <li>Compresión de imágenes</li>
                          <li>Detección de anomalías</li>
                        </ul>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Linear Regression Example */}
                  <Card className="border-t-4 border-t-[#2D89EF]">
                    <CardHeader>
                      <CardTitle className="text-lg text-[#2D89EF]">Regresión Lineal</CardTitle>
                      <CardDescription>
                        Algoritmo supervisado para predicción numérica
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm overflow-x-auto">
                        <pre>{`# Regresión Lineal (pseudocódigo)
def regresion_lineal(X, y):
    # X: características, y: variable objetivo
    
    # 1. Agregar término de sesgo (bias)
    X = agregar_columna_unos(X)
    
    # 2. Calcular coeficientes usando mínimos cuadrados
    # β = (X^T * X)^(-1) * X^T * y
    Xt = transpuesta(X)
    XtX = multiplicar(Xt, X)
    XtX_inv = invertir(XtX)
    Xty = multiplicar(Xt, y)
    coeficientes = multiplicar(XtX_inv, Xty)
    
    return coeficientes

def predecir(X, coeficientes):
    # Realizar predicción
    X = agregar_columna_unos(X)
    predicciones = multiplicar(X, coeficientes)
    return predicciones`}</pre>
                      </div>
                      <div className="mt-4 space-y-2">
                        <h4 className="font-semibold">Aplicaciones:</h4>
                        <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                          <li>Predicción de precios</li>
                          <li>Pronóstico de ventas</li>
                          <li>Análisis de tendencias</li>
                          <li>Estimación de demanda</li>
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Comparison Case */}
                <Card className="bg-[#ECECEC]">
                  <CardHeader>
                    <CardTitle>Caso Comparativo: Supervisado vs No Supervisado</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold text-[#2D89EF] mb-3">Escenario: Clientes de E-commerce</h4>
                        <p className="text-gray-700 mb-4">
                          Tenemos datos de clientes con historial de compras y queremos 
                          entender su comportamiento y predecir futuras compras.
                        </p>
                        
                        <div className="space-y-3">
                          <div className="p-3 bg-blue-50 rounded-lg">
                            <h5 className="font-semibold text-blue-800">Enfoque Supervisado</h5>
                            <p className="text-sm text-gray-700">
                              <strong>Objetivo:</strong> Predecir si un cliente comprará en el próximo mes
                            </p>
                            <p className="text-sm text-gray-700">
                              <strong>Datos:</strong> Historial de compras + etiqueta (compró/no compró)
                            </p>
                            <p className="text-sm text-gray-700">
                              <strong>Modelo:</strong> Regresión Logística o Random Forest
                            </p>
                            <p className="text-sm text-gray-700">
                              <strong>Resultado:</strong> Probabilidad de compra para cada cliente
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-[#FFB800] mb-3">Mismo Escenario, Diferente Enfoque</h4>
                        <p className="text-gray-700 mb-4">
                          Con los mismos datos, pero sin etiquetas de compra futura, 
                          queremos segmentar clientes para estrategias de marketing.
                        </p>
                        
                        <div className="space-y-3">
                          <div className="p-3 bg-yellow-50 rounded-lg">
                            <h5 className="font-semibold text-yellow-800">Enfoque No Supervisado</h5>
                            <p className="text-sm text-gray-700">
                              <strong>Objetivo:</strong> Agrupar clientes por comportamiento similar
                            </p>
                            <p className="text-sm text-gray-700">
                              <strong>Datos:</strong> Solo historial de compras (sin etiquetas)
                            </p>
                            <p className="text-sm text-gray-700">
                              <strong>Modelo:</strong> K-Means o DBSCAN
                            </p>
                            <p className="text-sm text-gray-700">
                              <strong>Resultado:</strong> Segmentos de clientes con patrones similares
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-6 p-4 bg-white rounded-lg">
                      <h4 className="font-semibold mb-2">Conclusión del Caso</h4>
                      <p className="text-gray-700">
                        El enfoque <strong>supervisado</strong> nos permite hacer predicciones específicas 
                        cuando tenemos datos etiquetados, mientras que el enfoque <strong>no supervisado</strong> 
                        nos ayuda a descubrir estructura y patrones en los datos sin necesidad de etiquetas. 
                        Ambos enfoques son complementarios y su elección depende del objetivo y los datos disponibles.
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Resources */}
                <Card>
                  <CardHeader>
                    <CardTitle>Recursos Externos</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <h4 className="font-semibold">Documentación y Bibliotecas</h4>
                        <ul className="space-y-1">
                          <li>
                            <a href="https://scikit-learn.org/" target="_blank" rel="noopener noreferrer" 
                               className="text-blue-600 hover:underline text-sm">
                              Scikit-learn - Biblioteca de Machine Learning en Python
                            </a>
                          </li>
                          <li>
                            <a href="https://www.tensorflow.org/" target="_blank" rel="noopener noreferrer" 
                               className="text-blue-600 hover:underline text-sm">
                              TensorFlow - Plataforma de ML de Google
                            </a>
                          </li>
                          <li>
                            <a href="https://pytorch.org/" target="_blank" rel="noopener noreferrer" 
                               className="text-blue-600 hover:underline text-sm">
                              PyTorch - Framework de aprendizaje profundo
                            </a>
                          </li>
                        </ul>
                      </div>
                      <div className="space-y-2">
                        <h4 className="font-semibold">Cursos y Artículos</h4>
                        <ul className="space-y-1">
                          <li>
                            <a href="https://www.coursera.org/learn/machine-learning" target="_blank" rel="noopener noreferrer" 
                               className="text-blue-600 hover:underline text-sm">
                              Machine Learning - Andrew Ng (Coursera)
                            </a>
                          </li>
                          <li>
                            <a href="https://towardsdatascience.com/" target="_blank" rel="noopener noreferrer" 
                               className="text-blue-600 hover:underline text-sm">
                              Towards Data Science - Artículos y tutoriales
                            </a>
                          </li>
                          <li>
                            <a href="https://www.kaggle.com/learn" target="_blank" rel="noopener noreferrer" 
                               className="text-blue-600 hover:underline text-sm">
                              Kaggle Learn - Cursos prácticos
                            </a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Footer */}
        <footer className="mt-12 text-center text-gray-600 text-sm" style={{ fontFamily: 'Open Sans, sans-serif' }}>
          <p>Material académico para curso de Inteligencia Artificial y Machine Learning</p>
          <p>Autor: Frank Yesid Zapata</p>
        </footer>
      </div>
    </div>
  )
}