## tokenizes: tokens

```
comment[0,8|2,8|0,2]// class[9,14] name[15,16] {[17,18] name[23,25] ([25,26] )[26,27] {[28,29] }[29,30] comment[31,38|33,36|31,33]/* comment[39,46|41,44|39,41]/* name[51,53] ([53,54] )[54,55] {[56,57] }[57,58] }[59,60] class[62,67] name[68,69] {[70,71] name[76,78] ([78,79] )[79,80] {[81,82] }[82,83] comment[84,91|86,89|84,86]/* comment[92,99|94,97|92,94]/* comment[100,107|102,105|100,102]/* name[112,114] ([114,115] )[115,116] {[117,118] }[118,119] }[120,121] end=122
```

## parses: tree

```
Program[0,122] sourceType="module"
  body[0]: ClassDeclaration[9,60]
    id: Identifier[15,16] name="C"
    body: ClassBody[17,60]
      body[0]: MethodDefinition[23,30] kind="method"
        key: Identifier[23,25] name="ma"
        value: FunctionExpression[25,30]
          body: BlockStatement[28,30]
      body[1]: MethodDefinition[51,58] kind="method"
        key: Identifier[51,53] name="mb"
        value: FunctionExpression[53,58]
          body: BlockStatement[56,58]
  body[1]: ClassDeclaration[62,121]
    id: Identifier[68,69] name="D"
    body: ClassBody[70,121]
      body[0]: MethodDefinition[76,83] kind="method"
        key: Identifier[76,78] name="ma"
        value: FunctionExpression[78,83]
          body: BlockStatement[81,83]
      body[1]: MethodDefinition[112,119] kind="method"
        key: Identifier[112,114] name="mb"
        value: FunctionExpression[114,119]
          body: BlockStatement[117,119]
```

## prints {"mode":"beautify"}: code

```
class C {
  ma() {}
  mb() {}
}

class D {
  ma() {}
  mb() {}
}
```

## prints {"mode":"minify"}: code

```
class C{ma(){}mb(){}}class D{ma(){}mb(){}}
```

## prints {"mode":"copy"}: code

```
// #8718
class C {
    ma() {} /* D */ /* E */
    mb() {}
}

class D {
    ma() {} /* D */ /* E */ /* F */
    mb() {}
}

```
