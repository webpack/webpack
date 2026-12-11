## tokenizes: tokens

```
class[0,5] name[6,8] {[9,10] name[13,14] ([14,15] )[15,16] {[17,18] }[18,19] }[20,21] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ClassDeclaration[0,21]
    id: Identifier[6,8] name="A4"
    body: ClassBody[9,21]
      body: MethodDefinition[13,19] kind="method"
        key: Identifier[13,14] name="m"
        value: FunctionExpression[14,19]
          body: BlockStatement[17,19]
```

## prints {"mode":"beautify"}: code

```
class A4 {
  m() {}
}
```

## prints {"mode":"minify"}: code

```
class A4{m(){}}
```

## prints {"mode":"copy"}: code

```
class A4 {
  m() {}
}

```
