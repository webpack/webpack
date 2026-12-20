## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[12,16|13,16]="foo" ([16,17] name[17,20] ,[20,21] ...[22,25] name[25,31] )[31,32] {[33,34] }[34,35] name[38,44] privateId[45,49|46,49]="bar" ([49,50] name[50,53] ,[53,54] ...[55,58] name[58,64] )[64,65] {[66,67] }[67,68] }[69,70] end=71
```

## parses: tree

```
Program[0,71] sourceType="module"
  body: ClassDeclaration[0,70]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,70]
      body[0]: MethodDefinition[12,35] kind="method"
        key: PrivateIdentifier[12,16] name="foo"
        value: FunctionExpression[16,35]
          params[0]: Identifier[17,20] name="arg"
          params[1]: RestElement[22,31]
            argument: Identifier[25,31] name="others"
          body: BlockStatement[33,35]
      body[1]: MethodDefinition[38,68] static kind="method"
        key: PrivateIdentifier[45,49] name="bar"
        value: FunctionExpression[49,68]
          params[0]: Identifier[50,53] name="arg"
          params[1]: RestElement[55,64]
            argument: Identifier[58,64] name="others"
          body: BlockStatement[66,68]
```

## prints {"mode":"beautify"}: code

```
class A {
  #foo(arg, ...others) {}
  static #bar(arg, ...others) {}
}
```

## prints {"mode":"minify"}: code

```
class A{#foo(arg,...others){}static#bar(arg,...others){}}
```

## prints {"mode":"copy"}: code

```
class A {
  #foo(arg, ...others) {}
  static #bar(arg, ...others) {}
}

```
