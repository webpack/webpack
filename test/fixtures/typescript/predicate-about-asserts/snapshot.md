## blanks: code

```
;                                               
;                                                      
function b(asserts)                    {}
const c = (asserts)                    => d;
class D {
	e(asserts)                    {}
}

```

## writes TypeScript's nodes: tree

```
Program[0,238] sourceType="module"
  body[0]: TSTypeAliasDeclaration[0,48]
    id: Identifier[5,6] name="A"
    typeAnnotation: TSFunctionType[9,47]
      params: Identifier[10,25] name="asserts"
        typeAnnotation: TSTypeAnnotation[17,25]
          typeAnnotation: TSStringKeyword[19,25]
      returnType: TSTypeAnnotation[27,47]
        typeAnnotation: TSTypePredicate[30,47]
          parameterName: Identifier[30,37] name="asserts"
          typeAnnotation: TSTypeAnnotation[41,47]
            typeAnnotation: TSStringKeyword[41,47]
  body[1]: TSDeclareFunction[49,104] declare
    id: Identifier[66,67] name="a"
    params: Identifier[68,83] name="asserts"
      typeAnnotation: TSTypeAnnotation[75,83]
        typeAnnotation: TSStringKeyword[77,83]
    returnType: TSTypeAnnotation[84,103]
      typeAnnotation: TSTypePredicate[86,103]
        parameterName: Identifier[86,93] name="asserts"
        typeAnnotation: TSTypeAnnotation[97,103]
          typeAnnotation: TSStringKeyword[97,103]
  body[2]: FunctionDeclaration[105,146]
    id: Identifier[114,115] name="b"
    params: Identifier[116,123] name="asserts"
    returnType: TSTypeAnnotation[124,143]
      typeAnnotation: TSTypePredicate[126,143]
        parameterName: Identifier[126,133] name="asserts"
        typeAnnotation: TSTypeAnnotation[137,143]
          typeAnnotation: TSStringKeyword[137,143]
    body: BlockStatement[144,146]
  body[3]: VariableDeclaration[147,191] kind="const"
    declarations: VariableDeclarator[153,190]
      id: Identifier[153,154] name="c"
      init: ArrowFunctionExpression[157,190] expression
        params: Identifier[158,165] name="asserts"
        returnType: TSTypeAnnotation[166,185]
          typeAnnotation: TSTypePredicate[168,185]
            parameterName: Identifier[168,175] name="asserts"
            typeAnnotation: TSTypeAnnotation[179,185]
              typeAnnotation: TSStringKeyword[179,185]
        body: Identifier[189,190] name="d"
  body[4]: ClassDeclaration[192,237]
    id: Identifier[198,199] name="D"
    body: ClassBody[200,237]
      body: MethodDefinition[203,235] kind="method"
        key: Identifier[203,204] name="e"
        value: FunctionExpression[204,235]
          params: Identifier[205,212] name="asserts"
          returnType: TSTypeAnnotation[213,232]
            typeAnnotation: TSTypePredicate[215,232]
              parameterName: Identifier[215,222] name="asserts"
              typeAnnotation: TSTypeAnnotation[226,232]
                typeAnnotation: TSStringKeyword[226,232]
          body: BlockStatement[233,235]
```

## tokenizes: tokens

```
;[0,1] ;[49,50] function[105,113] name[114,115] ([115,116] name[116,123] )[123,124] {[144,145] }[145,146] const[147,152] name[153,154] =[155,156] ([157,158] name[158,165] )[165,166] =>[186,188] name[189,190] ;[190,191] class[192,197] name[198,199] {[200,201] name[203,204] ([204,205] name[205,212] )[212,213] {[233,234] }[234,235] }[236,237] end=238
```

## parses: tree

```
Program[0,238] sourceType="module"
  body[0]: FunctionDeclaration[105,146]
    id: Identifier[114,115] name="b"
    params: Identifier[116,123] name="asserts"
    body: BlockStatement[144,146]
  body[1]: VariableDeclaration[147,191] kind="const"
    declarations: VariableDeclarator[153,190]
      id: Identifier[153,154] name="c"
      init: ArrowFunctionExpression[157,190] expression
        params: Identifier[158,165] name="asserts"
        body: Identifier[189,190] name="d"
  body[2]: ClassDeclaration[192,237]
    id: Identifier[198,199] name="D"
    body: ClassBody[200,237]
      body: MethodDefinition[203,235] kind="method"
        key: Identifier[203,204] name="e"
        value: FunctionExpression[204,235]
          params: Identifier[205,212] name="asserts"
          body: BlockStatement[233,235]
```

## prints {"mode":"beautify"}: code

```
function b(asserts) {}
const c = (asserts) => d;
class D {
  e(asserts) {}
}
```

## prints {"mode":"minify"}: code

```
function b(asserts){}const c=asserts=>d;class D{e(asserts){}}
```

## prints {"mode":"copy"}: code

```
;                                               
;                                                      
function b(asserts)                    {}
const c = (asserts)                    => d;
class D {
	e(asserts)                    {}
}

```

## prints {"typescript":true,"mode":"beautify"}: code

```
type A = (asserts: string) => asserts is string;
declare function a(asserts: string): asserts is string;
function b(asserts): asserts is string {}
const c = (asserts): asserts is string => d;
class D {
  e(asserts): asserts is string {}
}
```

## prints {"typescript":true,"mode":"minify"}: code

```
type A=(asserts:string)=>asserts is string;declare function a(asserts:string):asserts is string;function b(asserts):asserts is string{}const c=(asserts):asserts is string=>d;class D{e(asserts):asserts is string{}}
```
