## tokenizes: tokens

```
export[0,6] class[7,12] name[13,14] extends[15,22] ([23,24] true[24,28] ?[29,30] name[31,32] :[33,34] name[35,36] )[36,37] {[38,39] }[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: ExportNamedDeclaration[0,40]
    declaration: ClassDeclaration[7,40]
      id: Identifier[13,14] name="C"
      superClass: ConditionalExpression[24,36]
        test: Literal[24,28] value=true raw="true"
        consequent: Identifier[31,32] name="A"
        alternate: Identifier[35,36] name="B"
      body: ClassBody[38,40]
```

## prints {"mode":"beautify"}: code

```
export class C extends(true ? A : B){}
```

## prints {"mode":"minify"}: code

```
export class C extends(true?A:B){}
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
export class C extends A{}
```

## prints {"mode":"copy"}: code

```
export class C extends (true ? A : B) {}
```
