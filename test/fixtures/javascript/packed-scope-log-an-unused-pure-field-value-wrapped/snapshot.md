## tokenizes: tokens

```
export[0,6] class[7,12] name[13,14] {[15,16] name[18,24] name[25,26] =[27,28] ([29,30] )[30,31] =>[32,34] name[35,36] ;[36,37] name[39,40] =[41,42] name[43,44] ;[44,45] }[46,47] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body: ExportNamedDeclaration[0,47]
    declaration: ClassDeclaration[7,47]
      id: Identifier[13,14] name="A"
      body: ClassBody[15,47]
        body[0]: PropertyDefinition[18,37] static
          key: Identifier[25,26] name="v"
          value: ArrowFunctionExpression[29,36] expression
            body: Identifier[35,36] name="c"
        body[1]: PropertyDefinition[39,45]
          key: Identifier[39,40] name="w"
          value: Identifier[43,44] name="d"
```

## prints {"mode":"beautify"}: code

```
export class A {
  static v=() => c;
  w=d;
}
```

## prints {"mode":"minify"}: code

```
export class A{static v=()=>c;w=d}
```

## prints {"mode":"copy"}: code

```
export class A {
	static v = () => c;
	w = d;
}

```
