## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[9,15] [[16,17] string[17,28|18,27]="prototype" ][28,29] ([29,30] )[30,31] {[31,32] }[32,33] }[33,34] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: ClassDeclaration[0,34]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,34]
      body: MethodDefinition[9,33] computed static kind="method"
        key: Literal[17,28] value="prototype" raw="\"prototype\""
        value: FunctionExpression[29,33]
          body: BlockStatement[31,33]
```

## prints {"mode":"beautify"}: code

```
class A {
  static ["prototype"]() {}
}
```

## prints {"mode":"minify"}: code

```
class A{static["prototype"](){}}
```

## prints {"mode":"copy"}: code

```
class A {static ["prototype"](){}}

```
