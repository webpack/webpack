## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,17] ([17,18] )[18,19] comment[20,32|22,32|20,22]// {[35,36] comment[41,53|43,53|41,43]// }[56,57] }[58,59] end=60
```

## parses: tree

```
Program[0,60] sourceType="module"
  body: ClassDeclaration[0,59]
    id: Identifier[6,7] name="x"
    body: ClassBody[8,59]
      body: MethodDefinition[12,57] kind="method"
        key: Identifier[12,17] name="focus"
        value: FunctionExpression[17,57]
          body: BlockStatement[35,57]
```

## prints {"mode":"beautify"}: code

```
class x {
  focus() {}
}
```

## prints {"mode":"minify"}: code

```
class x{focus(){}}
```

## prints {"mode":"copy"}: code

```
class x {
  focus() // comment 1
  {
    // comment 2
  }
}

```
