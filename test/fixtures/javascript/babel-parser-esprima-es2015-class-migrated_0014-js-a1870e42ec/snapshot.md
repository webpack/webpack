## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[9,15] [[15,16] name[16,17] ][17,18] ([18,19] )[19,20] {[20,21] }[21,22] ;[22,23] name[24,30] [[30,31] name[31,32] ][32,33] ([33,34] )[34,35] {[35,36] }[36,37] }[37,38] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: ClassDeclaration[0,38]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,38]
      body[0]: MethodDefinition[9,22] computed static kind="method"
        key: Identifier[16,17] name="a"
        value: FunctionExpression[18,22]
          body: BlockStatement[20,22]
      body[1]: MethodDefinition[24,37] computed static kind="method"
        key: Identifier[31,32] name="b"
        value: FunctionExpression[33,37]
          body: BlockStatement[35,37]
```

## prints {"mode":"beautify"}: code

```
class A {
  static [a]() {}
  static [b]() {}
}
```

## prints {"mode":"minify"}: code

```
class A{static[a](){}static[b](){}}
```

## prints {"mode":"copy"}: code

```
class A {static[a](){}; static[b](){}}

```
