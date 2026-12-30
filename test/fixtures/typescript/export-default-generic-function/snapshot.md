## blanks: code

```
;                                    
export default function    (a   )    {
	return a;
}

```

## writes TypeScript's nodes: tree

```
Program[0,90] sourceType="module"
  body[0]: ExportDefaultDeclaration[0,37] exportKind="value"
    declaration: TSDeclareFunction[15,37]
      typeParameters: TSTypeParameterDeclaration[24,27]
        params: TSTypeParameter[25,26]
          name: Identifier[25,26] name="T"
      params: Identifier[28,32] name="a"
        typeAnnotation: TSTypeAnnotation[29,32]
          typeAnnotation: TSTypeReference[31,32]
            typeName: Identifier[31,32] name="T"
      returnType: TSTypeAnnotation[33,36]
        typeAnnotation: TSTypeReference[35,36]
          typeName: Identifier[35,36] name="T"
  body[1]: ExportDefaultDeclaration[38,89] exportKind="value"
    declaration: FunctionDeclaration[53,89]
      typeParameters: TSTypeParameterDeclaration[62,65]
        params: TSTypeParameter[63,64]
          name: Identifier[63,64] name="T"
      params: Identifier[66,70] name="a"
        typeAnnotation: TSTypeAnnotation[67,70]
          typeAnnotation: TSTypeReference[69,70]
            typeName: Identifier[69,70] name="T"
      returnType: TSTypeAnnotation[71,74]
        typeAnnotation: TSTypeReference[73,74]
          typeName: Identifier[73,74] name="T"
      body: BlockStatement[75,89]
        body: ReturnStatement[78,87]
          argument: Identifier[85,86] name="a"
```

## tokenizes: tokens

```
;[0,1] export[38,44] default[45,52] function[53,61] ([65,66] name[66,67] )[70,71] {[75,76] return[78,84] name[85,86] ;[86,87] }[88,89] end=90
```

## parses: tree

```
Program[0,90] sourceType="module"
  body: ExportDefaultDeclaration[38,89]
    declaration: FunctionDeclaration[53,89]
      params: Identifier[66,67] name="a"
      body: BlockStatement[75,89]
        body: ReturnStatement[78,87]
          argument: Identifier[85,86] name="a"
```

## prints {"mode":"beautify"}: code

```
export default function (a) {
  return a;
}
```

## prints {"mode":"minify"}: code

```
export default function(a){return a}
```

## prints {"mode":"copy"}: code

```
;                                    
export default function    (a   )    {
	return a;
}

```

## prints {"typescript":true,"mode":"beautify"}: code

```
export default function <T>(a: T): T;
export default function <T>(a: T): T {
  return a;
}
```

## prints {"typescript":true,"mode":"minify"}: code

```
export default function<T>(a:T):T;export default function<T>(a:T):T{return a}
```
