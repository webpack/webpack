## tokenizes: tokens

```
class[0,5] name[6,7] {[7,8] name[8,9] ([9,10] )[10,11] {[11,12] }[12,13] }[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ClassDeclaration[0,14]
    id: Identifier[6,7] name="A"
    body: ClassBody[7,14]
      body: MethodDefinition[8,13] kind="method"
        key: Identifier[8,9] name="a"
        value: FunctionExpression[9,13]
          body: BlockStatement[11,13]
```

## prints {"mode":"beautify"}: code

```
class A {
  a() {}
}
```

## prints {"mode":"minify"}: code

```
class A{a(){}}
```

## prints {"mode":"copy"}: code

```
class A{a(){}}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["MethodDefinition"],"exit":false,"at":[{"type":"MethodDefinition","do":"setText","args":[{"Part":"kind"},"set"]}]}}: code

```
class A{a(){}}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["MethodDefinition"],"exit":false,"at":[{"type":"MethodDefinition","do":"setText","args":[{"Part":"kind"},"set"]}]}}: visits

```
MethodDefinition[8,13] !setText: javascript syntax: a MethodDefinition's kind cannot be "set": a setter is a plain function of one parameter
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["MethodDefinition"],"exit":false,"at":[{"type":"MethodDefinition","do":"setText","args":[{"Part":"kind"},"constructor"]}]}}: code

```
class A{a(){}}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["MethodDefinition"],"exit":false,"at":[{"type":"MethodDefinition","do":"setText","args":[{"Part":"kind"},"constructor"]}]}}: visits

```
MethodDefinition[8,13] !setText: javascript syntax: a MethodDefinition's kind cannot be "constructor": a constructor is a plain method named constructor
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["MethodDefinition"],"exit":false,"at":[{"type":"MethodDefinition","do":"setText","args":[{"Part":"kind"},"init"]}]}}: code

```
class A{a(){}}
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["MethodDefinition"],"exit":false,"at":[{"type":"MethodDefinition","do":"setText","args":[{"Part":"kind"},"init"]}]}}: visits

```
MethodDefinition[8,13] !setText: javascript syntax: a MethodDefinition's kind cannot be "init": a method is method, get, set or constructor
```
