## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,13] ([13,14] )[14,15] {[16,17] comment[22,26|24,26|22,24]// name[31,32] ([32,33] )[33,34] ;[34,35] }[38,39] }[40,41] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: ClassDeclaration[0,41]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,41]
      body: MethodDefinition[12,39] kind="method"
        key: Identifier[12,13] name="m"
        value: FunctionExpression[13,39]
          body: BlockStatement[16,39]
            body: ExpressionStatement[31,35]
              expression: CallExpression[31,34]
                callee: Identifier[31,32] name="a"
```

## prints {"mode":"beautify"}: code

```
class A {
  m() {
    a();
  }
}
```

## prints {"mode":"minify"}: code

```
class A{m(){a()}}
```

## prints {"mode":"copy"}: code

```
class A {
  m() {
    // c
    a();
  }
}

```
