## blanks: code

```
;                                      
;                                                                     
      
 
;                                                             
               
 
;                                                       
const after = 1;

```

## writes TypeScript's nodes: tree

```
Program[0,275] sourceType="module"
  body[0]: ClassDeclaration[0,39] declare
    id: Identifier[14,15] name="A"
    superClass: CallExpression[24,36]
      callee: MemberExpression[24,32]
        object: Identifier[24,25] name="B"
        property: Identifier[26,32] name="extend"
      arguments: ObjectExpression[33,35]
    body: ClassBody[37,39]
  body[1]: ClassDeclaration[40,119] declare
    id: Identifier[54,55] name="C"
    typeParameters: TSTypeParameterDeclaration[55,69]
      params: TSTypeParameter[56,68]
        name: Identifier[56,57] name="T"
        constraint: TSTypeLiteral[66,68]
    superClass: CallExpression[78,108]
      callee: CallExpression[78,104]
        callee: Identifier[78,81] name="mix"
        typeArguments: TSTypeParameterInstantiation[81,84]
          params: TSTypeReference[82,83]
            typeName: Identifier[82,83] name="T"
        arguments: ObjectExpression[85,103]
          properties[0]: Property[87,93] kind="init"
            key: Identifier[87,88] name="a"
            value: Literal[90,93] raw="/}/"
          properties[1]: Property[95,101] kind="init"
            key: Identifier[95,96] name="b"
            value: Literal[98,101] value="{" raw="\"{\""
      arguments: ObjectExpression[105,107]
    body: ClassBody[109,119]
      body: PropertyDefinition[112,117]
        key: Identifier[112,113] name="c"
        typeAnnotation: TSTypeAnnotation[113,116]
          typeAnnotation: TSTypeReference[115,116]
            typeName: Identifier[115,116] name="T"
  body[2]: ClassDeclaration[120,200] declare abstract
    id: Identifier[143,144] name="D"
    superClass: ClassExpression[154,162]
      body: ClassBody[160,162]
    implements: TSClassImplements[175,180]
      expression: Identifier[175,176] name="E"
      typeArguments: TSTypeParameterInstantiation[176,180]
        params: TSTypeLiteral[177,179]
    body: ClassBody[181,200]
      body: TSAbstractPropertyDefinition[184,198]
        key: Identifier[193,194] name="d"
        typeAnnotation: TSTypeAnnotation[194,197]
          typeAnnotation: TSLiteralType[196,197]
            literal: Literal[196,197] value=1 raw="1"
  body[3]: ExportNamedDeclaration[201,257] exportKind="type"
    declaration: ClassDeclaration[208,257] declare
      id: Identifier[222,223] name="F"
      superClass: MemberExpression[232,250] computed
        object: Identifier[232,238] name="mixins"
        property: MemberExpression[239,249]
          object: ObjectExpression[239,247]
            properties: Property[241,245] kind="init"
              key: Identifier[241,242] name="a"
              value: Literal[244,245] value=1 raw="1"
          property: Identifier[248,249] name="a"
      superTypeArguments: TSTypeParameterInstantiation[250,254]
        params: TSTypeLiteral[251,253]
      body: ClassBody[255,257]
  body[4]: VariableDeclaration[258,274] kind="const"
    declarations: VariableDeclarator[264,273]
      id: Identifier[264,269] name="after"
      init: Literal[272,273] value=1 raw="1"
```

## tokenizes: tokens

```
;[0,1] ;[40,41] ;[120,121] ;[201,202] const[258,263] name[264,269] =[270,271] num[272,273] ;[273,274] end=275
```

## parses: tree

```
Program[0,275] sourceType="module"
  body: VariableDeclaration[258,274] kind="const"
    declarations: VariableDeclarator[264,273]
      id: Identifier[264,269] name="after"
      init: Literal[272,273] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
const after = 1;
```

## prints {"mode":"minify"}: code

```
const after=1;
```

## prints {"mode":"copy"}: code

```
;                                      
;                                                                     
      
 
;                                                             
               
 
;                                                       
const after = 1;

```
