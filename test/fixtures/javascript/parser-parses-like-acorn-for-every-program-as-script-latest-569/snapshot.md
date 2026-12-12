## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] ;[10,11] name[12,13] ([13,14] )[14,15] {[16,17] }[17,18] ;[19,20] }[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ClassDeclaration[0,22]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,22]
      body: MethodDefinition[12,18] kind="method"
        key: Identifier[12,13] name="m"
        value: FunctionExpression[13,18]
          body: BlockStatement[16,18]
```

## prints {"mode":"beautify"}: code

```
class A {
  m() {}
}
```

## prints {"mode":"minify"}: code

```
class A{m(){}}
```

## prints {"mode":"copy"}: code

```
class A { ; m() {} ; }
```
