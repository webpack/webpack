## tokenizes: tokens

```
comment[0,83|2,83|0,2]// class[84,89] name[90,91] {[92,93] name[96,99] ([104,105] )[105,106] {[107,108] }[108,109] }[110,111] end=112
```

## parses: tree

```
Program[0,112] sourceType="module"
  body: ClassDeclaration[84,111]
    id: Identifier[90,91] name="C"
    body: ClassBody[92,111]
      body: MethodDefinition[96,109] kind="method"
        key: Identifier[96,99] name="foo"
        value: FunctionExpression[104,109]
          body: BlockStatement[107,109]
```

## prints {"mode":"beautify"}: code

```
class C {
  foo() {}
}
```

## prints {"mode":"minify"}: code

```
class C{foo(){}}
```

## prints {"mode":"copy"}: code

```
// https://github.com/facebook/flow/commit/78f657e8da014e16ff509ad34f8178b158c47af7
class C {
  foo
    () {}
}

```
