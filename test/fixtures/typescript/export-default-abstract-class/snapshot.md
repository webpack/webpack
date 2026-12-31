## blanks: code

```
export default          class A    extends B                 {
	;             
}

```

## writes TypeScript's nodes: tree

```
Program[0,81] sourceType="module"
  body: ExportDefaultDeclaration[0,80] exportKind="value"
    declaration: ClassDeclaration[15,80] abstract
      id: Identifier[30,31] name="A"
      typeParameters: TSTypeParameterDeclaration[31,34]
        params: TSTypeParameter[32,33]
          name: Identifier[32,33] name="T"
      superClass: Identifier[43,44] name="B"
      superTypeArguments: TSTypeParameterInstantiation[44,47]
        params: TSTypeReference[45,46]
          typeName: Identifier[45,46] name="T"
      implements: TSClassImplements[59,60]
        expression: Identifier[59,60] name="C"
      body: ClassBody[61,80]
        body: TSAbstractPropertyDefinition[64,78]
          key: Identifier[73,74] name="d"
          typeAnnotation: TSTypeAnnotation[74,77]
            typeAnnotation: TSTypeReference[76,77]
              typeName: Identifier[76,77] name="E"
```

## tokenizes: tokens

```
export[0,6] default[7,14] class[24,29] name[30,31] extends[35,42] name[43,44] {[61,62] ;[64,65] }[79,80] end=81
```

## parses: tree

```
Program[0,81] sourceType="module"
  body: ExportDefaultDeclaration[0,80]
    declaration: ClassDeclaration[24,80]
      id: Identifier[30,31] name="A"
      superClass: Identifier[43,44] name="B"
      body: ClassBody[61,80]
```

## prints {"mode":"beautify"}: code

```
export default class A extends B {}
```

## prints {"mode":"minify"}: code

```
export default class A extends B{}
```

## prints {"mode":"copy"}: code

```
export default          class A    extends B                 {
	;             
}

```

## prints {"typescript":true,"mode":"beautify"}: code

```
export default abstract class A<T> extends B<T> implements C {
  abstract d: E;
}
```

## prints {"typescript":true,"mode":"minify"}: code

```
export default abstract class A<T>extends B<T>implements C{abstract d:E}
```
