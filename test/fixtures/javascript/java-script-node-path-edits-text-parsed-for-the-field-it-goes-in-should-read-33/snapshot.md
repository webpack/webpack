## tokenizes: tokens

```
class[0,5] name[6,7] {[7,8] name[8,14] {[14,15] name[15,16] ;[16,17] }[17,18] }[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ClassDeclaration[0,19]
    id: Identifier[6,7] name="A"
    body: ClassBody[7,19]
      body: StaticBlock[8,18]
        body: ExpressionStatement[15,17]
          expression: Identifier[15,16] name="a"
```

## prints {"mode":"beautify"}: code

```
class A {
  static {
    a;
  }
}
```

## prints {"mode":"minify"}: code

```
class A{static{a}}
```

## prints {"mode":"copy"}: code

```
class A{static{a;}}
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"insert","args":["after","with(b);"]}]}}: code

```
class A{static{a}}
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["ExpressionStatement"],"exit":false,"at":[{"type":"ExpressionStatement","do":"insert","args":["after","with(b);"]}]}}: visits

```
ExpressionStatement[15,17] !insert: javascript syntax: "with(b);" does not read as a StaticBlock's body: 'with' in strict mode (1:13)
```
