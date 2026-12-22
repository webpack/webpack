## tokenizes: tokens

```
class[0,5] name[6,7] {[7,8] name[8,19] ([19,20] )[20,21] {[21,22] }[22,23] }[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ClassDeclaration[0,24]
    id: Identifier[6,7] name="A"
    body: ClassBody[7,24]
      body: MethodDefinition[8,23] kind="constructor"
        key: Identifier[8,19] name="constructor"
        value: FunctionExpression[19,23]
          body: BlockStatement[21,23]
```

## prints {"mode":"beautify"}: code

```
class A {
  constructor() {}
}
```

## prints {"mode":"minify"}: code

```
class A{constructor(){}}
```

## prints {"mode":"copy"}: code

```
class A{constructor(){}}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["MethodDefinition"],"exit":false,"at":[{"type":"MethodDefinition","do":"setFlag","args":[{"Flag":"static"},true]}]}}: code

```
class A{constructor(){}}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["MethodDefinition"],"exit":false,"at":[{"type":"MethodDefinition","do":"setFlag","args":[{"Flag":"static"},true]}]}}: visits

```
MethodDefinition[8,23] !setFlag: javascript syntax: a MethodDefinition's static cannot be set: a constructor is never static
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["MethodDefinition"],"exit":false,"at":[{"type":"MethodDefinition","do":"setText","args":[{"Part":"kind"},"method"]},{"type":"MethodDefinition","do":"setText","args":[{"Part":"kind"},"constructor"]}]}}: code

```
class A{constructor(){}}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["MethodDefinition"],"exit":false,"at":[{"type":"MethodDefinition","do":"setText","args":[{"Part":"kind"},"method"]},{"type":"MethodDefinition","do":"setText","args":[{"Part":"kind"},"constructor"]}]}}: visits

```
MethodDefinition[8,23] !setText !setText
```
