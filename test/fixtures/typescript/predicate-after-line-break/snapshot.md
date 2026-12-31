## blanks: code

```
;                                
          
function b(c)           
          {}

```

## writes TypeScript's nodes: tree

```
Program[0,83] sourceType="module"
  body[0]: TSTypeAliasDeclaration[0,44]
    id: Identifier[5,6] name="A"
    typeAnnotation: TSFunctionType[9,43]
      params: Identifier[10,19] name="a"
        typeAnnotation: TSTypeAnnotation[11,19]
          typeAnnotation: TSStringKeyword[13,19]
      returnType: TSTypeAnnotation[21,43]
        typeAnnotation: TSTypePredicate[24,43] asserts
          parameterName: Identifier[32,33] name="a"
          typeAnnotation: TSTypeAnnotation[37,43]
            typeAnnotation: TSStringKeyword[37,43]
  body[1]: FunctionDeclaration[45,82]
    id: Identifier[54,55] name="b"
    params: Identifier[56,57] name="c"
    returnType: TSTypeAnnotation[58,79]
      typeAnnotation: TSTypePredicate[60,79] asserts
        parameterName: Identifier[68,69] name="c"
        typeAnnotation: TSTypeAnnotation[73,79]
          typeAnnotation: TSStringKeyword[73,79]
    body: BlockStatement[80,82]
```

## tokenizes: tokens

```
;[0,1] function[45,53] name[54,55] ([55,56] name[56,57] )[57,58] {[80,81] }[81,82] end=83
```

## parses: tree

```
Program[0,83] sourceType="module"
  body: FunctionDeclaration[45,82]
    id: Identifier[54,55] name="b"
    params: Identifier[56,57] name="c"
    body: BlockStatement[80,82]
```

## prints {"mode":"beautify"}: code

```
function b(c) {}
```

## prints {"mode":"minify"}: code

```
function b(c){}
```

## prints {"mode":"copy"}: code

```
;                                
          
function b(c)           
          {}

```

## prints {"typescript":true,"mode":"beautify"}: code

```
type A = (a: string) => asserts a is string;
function b(c): asserts c is string {}
```

## prints {"typescript":true,"mode":"minify"}: code

```
type A=(a:string)=>asserts a is string;function b(c):asserts c is string{}
```
