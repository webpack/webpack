## blanks: code

```
const call = a ? async    (b) : c => d;
const arrow = a ? async    (b)     => d : e;
const plain = a ?    (b)    => d : e;
const nested = a ? b ? async    (c)     => e : f : g;
const block = a ?    (b   )    => { return `${b}`; } : d;

```

## writes TypeScript's nodes: tree

```
Program[0,235] sourceType="module"
  body[0]: VariableDeclaration[0,39] kind="const"
    declarations: VariableDeclarator[6,38]
      id: Identifier[6,10] name="call"
      init: ConditionalExpression[13,38]
        test: Identifier[13,14] name="a"
        consequent: CallExpression[17,29]
          callee: Identifier[17,22] name="async"
          typeArguments: TSTypeParameterInstantiation[23,26]
            params: TSTypeReference[24,25]
              typeName: Identifier[24,25] name="T"
          arguments: Identifier[27,28] name="b"
        alternate: ArrowFunctionExpression[32,38] expression
          params: Identifier[32,33] name="c"
          body: Identifier[37,38] name="d"
  body[1]: VariableDeclaration[40,84] kind="const"
    declarations: VariableDeclarator[46,83]
      id: Identifier[46,51] name="arrow"
      init: ConditionalExpression[54,83]
        test: Identifier[54,55] name="a"
        consequent: ArrowFunctionExpression[58,79] expression async
          typeParameters: TSTypeParameterDeclaration[64,67]
            params: TSTypeParameter[65,66]
              name: Identifier[65,66] name="T"
          params: Identifier[68,69] name="b"
          returnType: TSTypeAnnotation[71,74]
            typeAnnotation: TSTypeReference[73,74]
              typeName: Identifier[73,74] name="c"
          body: Identifier[78,79] name="d"
        alternate: Identifier[82,83] name="e"
  body[2]: VariableDeclaration[85,122] kind="const"
    declarations: VariableDeclarator[91,121]
      id: Identifier[91,96] name="plain"
      init: ConditionalExpression[99,121]
        test: Identifier[99,100] name="a"
        consequent: ArrowFunctionExpression[103,117] expression
          typeParameters: TSTypeParameterDeclaration[103,106]
            params: TSTypeParameter[104,105]
              name: Identifier[104,105] name="T"
          params: Identifier[107,108] name="b"
          returnType: TSTypeAnnotation[109,112]
            typeAnnotation: TSTypeReference[111,112]
              typeName: Identifier[111,112] name="c"
          body: Identifier[116,117] name="d"
        alternate: Identifier[120,121] name="e"
  body[3]: VariableDeclaration[123,176] kind="const"
    declarations: VariableDeclarator[129,175]
      id: Identifier[129,135] name="nested"
      init: ConditionalExpression[138,175]
        test: Identifier[138,139] name="a"
        consequent: ConditionalExpression[142,171]
          test: Identifier[142,143] name="b"
          consequent: ArrowFunctionExpression[146,167] expression async
            typeParameters: TSTypeParameterDeclaration[152,155]
              params: TSTypeParameter[153,154]
                name: Identifier[153,154] name="T"
            params: Identifier[156,157] name="c"
            returnType: TSTypeAnnotation[159,162]
              typeAnnotation: TSTypeReference[161,162]
                typeName: Identifier[161,162] name="d"
            body: Identifier[166,167] name="e"
          alternate: Identifier[170,171] name="f"
        alternate: Identifier[174,175] name="g"
  body[4]: VariableDeclaration[177,234] kind="const"
    declarations: VariableDeclarator[183,233]
      id: Identifier[183,188] name="block"
      init: ConditionalExpression[191,233]
        test: Identifier[191,192] name="a"
        consequent: ArrowFunctionExpression[195,229]
          typeParameters: TSTypeParameterDeclaration[195,198]
            params: TSTypeParameter[196,197]
              name: Identifier[196,197] name="T"
          params: Identifier[199,203] name="b"
            typeAnnotation: TSTypeAnnotation[200,203]
              typeAnnotation: TSTypeReference[202,203]
                typeName: Identifier[202,203] name="T"
          returnType: TSTypeAnnotation[204,207]
            typeAnnotation: TSTypeReference[206,207]
              typeName: Identifier[206,207] name="c"
          body: BlockStatement[211,229]
            body: ReturnStatement[213,227]
              argument: TemplateLiteral[220,226]
                quasis[0]: TemplateElement[221,221] value={"raw":"","cooked":""}
                quasis[1]: TemplateElement[225,225] value={"raw":"","cooked":""} tail
                expressions: Identifier[223,224] name="b"
        alternate: Identifier[232,233] name="d"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
const call = a ? async<T>(b) : (c) => d;
const arrow = a ? async <T>(b): c => d : e;
const plain = a ? <T>(b): c => d : e;
const nested = a ? b ? async <T>(c): d => e : f : g;
const block = a ? <T>(b: T): c => `${b}` : d;
```

## prints {"typescript":true,"mode":"minify"}: code

```
const call=a?async<T>(b):(c)=>d;const arrow=a?async<T>(b):c=>d:e;const plain=a?<T>(b):c=>d:e;const nested=a?b?async<T>(c):d=>e:f:g;const block=a?<T>(b:T):c=>`${b}`:d;
```

## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] name[13,14] ?[15,16] name[17,22] ([26,27] name[27,28] )[28,29] :[30,31] name[32,33] =>[34,36] name[37,38] ;[38,39] const[40,45] name[46,51] =[52,53] name[54,55] ?[56,57] name[58,63] ([67,68] name[68,69] )[69,70] =>[75,77] name[78,79] :[80,81] name[82,83] ;[83,84] const[85,90] name[91,96] =[97,98] name[99,100] ?[101,102] ([106,107] name[107,108] )[108,109] =>[113,115] name[116,117] :[118,119] name[120,121] ;[121,122] const[123,128] name[129,135] =[136,137] name[138,139] ?[140,141] name[142,143] ?[144,145] name[146,151] ([155,156] name[156,157] )[157,158] =>[163,165] name[166,167] :[168,169] name[170,171] :[172,173] name[174,175] ;[175,176] const[177,182] name[183,188] =[189,190] name[191,192] ?[193,194] ([198,199] name[199,200] )[203,204] =>[208,210] {[211,212] return[213,219] `[220,221] template[221,221] ${[221,223] name[223,224] }[224,225] template[225,225] `[225,226] ;[226,227] }[228,229] :[230,231] name[232,233] ;[233,234] end=235
```

## parses: tree

```
Program[0,235] sourceType="module"
  body[0]: VariableDeclaration[0,39] kind="const"
    declarations: VariableDeclarator[6,38]
      id: Identifier[6,10] name="call"
      init: ConditionalExpression[13,38]
        test: Identifier[13,14] name="a"
        consequent: CallExpression[17,29]
          callee: Identifier[17,22] name="async"
          arguments: Identifier[27,28] name="b"
        alternate: ArrowFunctionExpression[32,38] expression
          params: Identifier[32,33] name="c"
          body: Identifier[37,38] name="d"
  body[1]: VariableDeclaration[40,84] kind="const"
    declarations: VariableDeclarator[46,83]
      id: Identifier[46,51] name="arrow"
      init: ConditionalExpression[54,83]
        test: Identifier[54,55] name="a"
        consequent: ArrowFunctionExpression[58,79] expression async
          params: Identifier[68,69] name="b"
          body: Identifier[78,79] name="d"
        alternate: Identifier[82,83] name="e"
  body[2]: VariableDeclaration[85,122] kind="const"
    declarations: VariableDeclarator[91,121]
      id: Identifier[91,96] name="plain"
      init: ConditionalExpression[99,121]
        test: Identifier[99,100] name="a"
        consequent: ArrowFunctionExpression[106,117] expression
          params: Identifier[107,108] name="b"
          body: Identifier[116,117] name="d"
        alternate: Identifier[120,121] name="e"
  body[3]: VariableDeclaration[123,176] kind="const"
    declarations: VariableDeclarator[129,175]
      id: Identifier[129,135] name="nested"
      init: ConditionalExpression[138,175]
        test: Identifier[138,139] name="a"
        consequent: ConditionalExpression[142,171]
          test: Identifier[142,143] name="b"
          consequent: ArrowFunctionExpression[146,167] expression async
            params: Identifier[156,157] name="c"
            body: Identifier[166,167] name="e"
          alternate: Identifier[170,171] name="f"
        alternate: Identifier[174,175] name="g"
  body[4]: VariableDeclaration[177,234] kind="const"
    declarations: VariableDeclarator[183,233]
      id: Identifier[183,188] name="block"
      init: ConditionalExpression[191,233]
        test: Identifier[191,192] name="a"
        consequent: ArrowFunctionExpression[198,229]
          params: Identifier[199,200] name="b"
          body: BlockStatement[211,229]
            body: ReturnStatement[213,227]
              argument: TemplateLiteral[220,226]
                quasis[0]: TemplateElement[221,221] value={"raw":"","cooked":""}
                quasis[1]: TemplateElement[225,225] value={"raw":"","cooked":""} tail
                expressions: Identifier[223,224] name="b"
        alternate: Identifier[232,233] name="d"
```

## prints {"mode":"beautify"}: code

```
const call = a ? async(b) : (c) => d;
const arrow = a ? async (b) => d : e;
const plain = a ? (b) => d : e;
const nested = a ? b ? async (c) => e : f : g;
const block = a ? (b) => `${b}` : d;
```

## prints {"mode":"minify"}: code

```
const call=a?async(b):c=>d;const arrow=a?async b=>d:e;const plain=a?b=>d:e;const nested=a?b?async c=>e:f:g;const block=a?b=>`${b}`:d;
```

## prints {"mode":"copy"}: code

```
const call = a ? async    (b) : c => d;
const arrow = a ? async    (b)     => d : e;
const plain = a ?    (b)    => d : e;
const nested = a ? b ? async    (c)     => e : f : g;
const block = a ?    (b   )    => { return `${b}`; } : d;

```
