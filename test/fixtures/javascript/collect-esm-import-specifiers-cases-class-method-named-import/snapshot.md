## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] import[10,16] ([16,17] name[17,18] )[18,19] {[20,21] }[21,22] export[23,29] ([29,30] )[30,31] {[32,33] }[33,34] }[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: ClassDeclaration[0,36]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,36]
      body[0]: MethodDefinition[10,22] kind="method"
        key: Identifier[10,16] name="import"
        value: FunctionExpression[16,22]
          params: Identifier[17,18] name="a"
          body: BlockStatement[20,22]
      body[1]: MethodDefinition[23,34] kind="method"
        key: Identifier[23,29] name="export"
        value: FunctionExpression[29,34]
          body: BlockStatement[32,34]
```

## prints {"mode":"beautify"}: code

```
class A {
  import(a) {}
  export() {}
}
```

## prints {"mode":"minify"}: code

```
class A{import(a){}export(){}}
```

## prints {"mode":"copy"}: code

```
class A { import(a) {} export() {} }
```
