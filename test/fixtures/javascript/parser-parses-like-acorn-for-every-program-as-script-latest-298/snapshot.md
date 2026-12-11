## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,13] privateId[14,16|15,16]="a" ([16,17] )[17,18] {[19,20] }[20,21] name[22,25] privateId[26,28|27,28]="a" ([28,29] name[29,30] )[30,31] {[32,33] }[33,34] }[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: ClassDeclaration[0,36]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,36]
      body[0]: MethodDefinition[10,21] kind="get"
        key: PrivateIdentifier[14,16] name="a"
        value: FunctionExpression[16,21]
          body: BlockStatement[19,21]
      body[1]: MethodDefinition[22,34] kind="set"
        key: PrivateIdentifier[26,28] name="a"
        value: FunctionExpression[28,34]
          params: Identifier[29,30] name="v"
          body: BlockStatement[32,34]
```

## prints {"mode":"beautify"}: code

```
class A {
  get #a() {}
  set #a(v) {}
}
```

## prints {"mode":"minify"}: code

```
class A{get#a(){}set#a(v){}}
```

## prints {"mode":"copy"}: code

```
class A { get #a() {} set #a(v) {} }
```
