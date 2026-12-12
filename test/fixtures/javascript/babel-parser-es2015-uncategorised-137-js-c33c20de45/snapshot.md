## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,16] name[17,20] [[21,22] name[22,25] ][25,26] ([26,27] )[27,28] {[29,30] }[30,31] }[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ClassDeclaration[0,33]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,33]
      body: MethodDefinition[10,31] computed static kind="get"
        key: Identifier[22,25] name="foo"
        value: FunctionExpression[26,31]
          body: BlockStatement[29,31]
```

## prints {"mode":"beautify"}: code

```
class A {
  static get [foo]() {}
}
```

## prints {"mode":"minify"}: code

```
class A{static get[foo](){}}
```

## prints {"mode":"copy"}: code

```
class A { static get [foo]() {} }
```
