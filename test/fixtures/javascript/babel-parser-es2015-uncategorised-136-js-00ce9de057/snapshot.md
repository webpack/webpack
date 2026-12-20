## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,16] [[17,18] name[18,21] ][21,22] ([22,23] )[23,24] {[25,26] }[26,27] }[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ClassDeclaration[0,29]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,29]
      body: MethodDefinition[10,27] computed static kind="method"
        key: Identifier[18,21] name="foo"
        value: FunctionExpression[22,27]
          body: BlockStatement[25,27]
```

## prints {"mode":"beautify"}: code

```
class A {
  static [foo]() {}
}
```

## prints {"mode":"minify"}: code

```
class A{static[foo](){}}
```

## prints {"mode":"copy"}: code

```
class A { static [foo]() {} }
```
