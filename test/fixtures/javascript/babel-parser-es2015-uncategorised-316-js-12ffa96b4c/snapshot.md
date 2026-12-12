## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] *[10,11] name[11,17] ([17,18] )[18,19] {[20,21] }[21,22] }[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ClassDeclaration[0,24]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,24]
      body: MethodDefinition[10,22] kind="method"
        key: Identifier[11,17] name="static"
        value: FunctionExpression[17,22] generator
          body: BlockStatement[20,22]
```

## prints {"mode":"beautify"}: code

```
class A {
  * static() {}
}
```

## prints {"mode":"minify"}: code

```
class A{*static(){}}
```

## prints {"mode":"copy"}: code

```
class A { *static() {} }
```
