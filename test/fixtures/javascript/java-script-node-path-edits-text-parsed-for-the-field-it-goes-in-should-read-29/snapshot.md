## tokenizes: tokens

```
class[0,5] name[6,7] {[7,8] name[8,9] ([9,10] )[10,11] {[11,12] name[12,13] ;[13,14] }[14,15] }[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ClassDeclaration[0,16]
    id: Identifier[6,7] name="A"
    body: ClassBody[7,16]
      body: MethodDefinition[8,15] kind="method"
        key: Identifier[8,9] name="m"
        value: FunctionExpression[9,15]
          body: BlockStatement[11,15]
            body: ExpressionStatement[12,14]
              expression: Identifier[12,13] name="a"
```

## prints {"mode":"beautify"}: code

```
class A {
  m() {
    a;
  }
}
```

## prints {"mode":"minify"}: code

```
class A{m(){a}}
```

## prints {"mode":"copy"}: code

```
class A{m(){a;}}
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"insert","args":["after","with(b);"]}]}}: code

```
class A{m(){a}}
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"insert","args":["after","with(b);"]}]}}: visits

```
ExpressionStatement[12,14] !insert: javascript syntax: "with(b);" does not read as a BlockStatement's body: 'with' in strict mode (1:39)
```
