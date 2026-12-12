## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] string[10,13|11,12]="a" ([13,14] )[14,15] {[16,17] }[17,18] num[19,20] ([20,21] )[21,22] {[23,24] }[24,25] [[26,27] num[27,28] ][28,29] ([29,30] )[30,31] {[32,33] }[33,34] }[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: ClassDeclaration[0,36]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,36]
      body[0]: MethodDefinition[10,18] kind="method"
        key: Literal[10,13] value="a" raw="'a'"
        value: FunctionExpression[13,18]
          body: BlockStatement[16,18]
      body[1]: MethodDefinition[19,25] kind="method"
        key: Literal[19,20] value=1 raw="1"
        value: FunctionExpression[20,25]
          body: BlockStatement[23,25]
      body[2]: MethodDefinition[26,34] computed kind="method"
        key: Literal[27,28] value=2 raw="2"
        value: FunctionExpression[29,34]
          body: BlockStatement[32,34]
```

## prints {"mode":"beautify"}: code

```
class A {
  a() {}
  1() {}
  [2]() {}
}
```

## prints {"mode":"minify"}: code

```
class A{a(){}1(){}[2](){}}
```

## prints {"mode":"copy"}: code

```
class A { 'a'() {} 1() {} [2]() {} }
```
