## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[9,15] [[16,17] name[17,18] ][18,19] ([19,20] )[20,21] {[21,22] }[22,23] ;[23,24] }[24,25] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ClassDeclaration[0,25]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,25]
      body: MethodDefinition[9,23] computed static kind="method"
        key: Identifier[17,18] name="a"
        value: FunctionExpression[19,23]
          body: BlockStatement[21,23]
```

## prints {"mode":"beautify"}: code

```
class A {
  static [a]() {}
}
```

## prints {"mode":"minify"}: code

```
class A{static[a](){}}
```

## prints {"mode":"copy"}: code

```
class A {static [a](){};}

```
