## blanks: code

```
const handler = useCallback                        ((event) => {}, []);
const reducer = useReducer                                                     ((s) => s, 0);
const nested = make                          ();

```

## tokenizes: tokens

```
const[0,5] name[6,13] =[14,15] name[16,27] ([51,52] ([52,53] name[53,58] )[58,59] =>[60,62] {[63,64] }[64,65] ,[65,66] [[67,68] ][68,69] )[69,70] ;[70,71] const[72,77] name[78,85] =[86,87] name[88,98] ([151,152] ([152,153] name[153,154] )[154,155] =>[156,158] name[159,160] ,[160,161] num[162,163] )[163,164] ;[164,165] const[166,171] name[172,178] =[179,180] name[181,185] ([211,212] )[212,213] ;[213,214] end=215
```

## parses: tree

```
Program[0,215] sourceType="module"
  body[0]: VariableDeclaration[0,71] kind="const"
    declarations: VariableDeclarator[6,70]
      id: Identifier[6,13] name="handler"
      init: CallExpression[16,70]
        callee: Identifier[16,27] name="useCallback"
        arguments[0]: ArrowFunctionExpression[52,65]
          params: Identifier[53,58] name="event"
          body: BlockStatement[63,65]
        arguments[1]: ArrayExpression[67,69]
  body[1]: VariableDeclaration[72,165] kind="const"
    declarations: VariableDeclarator[78,164]
      id: Identifier[78,85] name="reducer"
      init: CallExpression[88,164]
        callee: Identifier[88,98] name="useReducer"
        arguments[0]: ArrowFunctionExpression[152,160] expression
          params: Identifier[153,154] name="s"
          body: Identifier[159,160] name="s"
        arguments[1]: Literal[162,163] value=0 raw="0"
  body[2]: VariableDeclaration[166,214] kind="const"
    declarations: VariableDeclarator[172,213]
      id: Identifier[172,178] name="nested"
      init: CallExpression[181,213]
        callee: Identifier[181,185] name="make"
```

## prints {"mode":"beautify"}: code

```
const handler = useCallback((event) => {}, []);
const reducer = useReducer((s) => s, 0);
const nested = make();
```

## prints {"mode":"minify"}: code

```
const handler=useCallback(event=>{},[]);const reducer=useReducer(s=>s,0);const nested=make();
```

## prints {"mode":"copy"}: code

```
const handler = useCallback                        ((event) => {}, []);
const reducer = useReducer                                                     ((s) => s, 0);
const nested = make                          ();

```

## writes TypeScript's nodes: tree

```
Program[0,215] sourceType="module"
  body[0]: VariableDeclaration[0,71] kind="const"
    declarations: VariableDeclarator[6,70]
      id: Identifier[6,13] name="handler"
      init: CallExpression[16,70]
        callee: Identifier[16,27] name="useCallback"
        typeArguments: TSTypeParameterInstantiation[27,51]
          params: TSFunctionType[28,50]
            params: Identifier[29,41] name="event"
              typeAnnotation: TSTypeAnnotation[34,41]
                typeAnnotation: TSTypeReference[36,41]
                  typeName: Identifier[36,41] name="Event"
            returnType: TSTypeAnnotation[43,50]
              typeAnnotation: TSVoidKeyword[46,50]
        arguments[0]: ArrowFunctionExpression[52,65]
          params: Identifier[53,58] name="event"
          body: BlockStatement[63,65]
        arguments[1]: ArrayExpression[67,69]
  body[1]: VariableDeclaration[72,165] kind="const"
    declarations: VariableDeclarator[78,164]
      id: Identifier[78,85] name="reducer"
      init: CallExpression[88,164]
        callee: Identifier[88,98] name="useReducer"
        typeArguments: TSTypeParameterInstantiation[98,151]
          params: TSFunctionType[99,150]
            params[0]: Identifier[100,113] name="state"
              typeAnnotation: TSTypeAnnotation[105,113]
                typeAnnotation: TSNumberKeyword[107,113]
            params[1]: Identifier[115,139] name="action"
              typeAnnotation: TSTypeAnnotation[121,139]
                typeAnnotation: TSTypeLiteral[123,139]
                  members: TSPropertySignature[125,137]
                    key: Identifier[125,129] name="type"
                    typeAnnotation: TSTypeAnnotation[129,137]
                      typeAnnotation: TSStringKeyword[131,137]
            returnType: TSTypeAnnotation[141,150]
              typeAnnotation: TSNumberKeyword[144,150]
        arguments[0]: ArrowFunctionExpression[152,160] expression
          params: Identifier[153,154] name="s"
          body: Identifier[159,160] name="s"
        arguments[1]: Literal[162,163] value=0 raw="0"
  body[2]: VariableDeclaration[166,214] kind="const"
    declarations: VariableDeclarator[172,213]
      id: Identifier[172,178] name="nested"
      init: CallExpression[181,213]
        callee: Identifier[181,185] name="make"
        typeArguments: TSTypeParameterInstantiation[185,211]
          params: TSTypeLiteral[186,210]
            members: TSPropertySignature[188,208]
              key: Identifier[188,189] name="a"
              typeAnnotation: TSTypeAnnotation[189,208]
                typeAnnotation: TSTypeReference[191,208]
                  typeName: Identifier[191,196] name="Array"
                  typeArguments: TSTypeParameterInstantiation[196,208]
                    params: TSFunctionType[197,207]
                      returnType: TSTypeAnnotation[200,207]
                        typeAnnotation: TSVoidKeyword[203,207]
```

## prints {"typescript":true,"mode":"beautify"}: code

```
const handler = useCallback<(event: Event) => void>((event) => {}, []);
const reducer =
  useReducer<(state: number, action: { type: string }) => number>((s) => s, 0);
const nested = make<{ a: Array<() => void> }>();
```

## prints {"typescript":true,"mode":"minify"}: code

```
const handler=useCallback<(event:Event)=>void>(event=>{},[]);const reducer=useReducer<(state:number,action:{type:string})=>number>(s=>s,0);const nested=make<{a:Array<()=>void>}>();
```
