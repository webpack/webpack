## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[15,17] ([18,19] name[19,20] )[20,21] return[22,28] num[29,30] ;[30,31] else[32,36] {[37,38] class[39,44] name[45,46] {[47,48] }[48,49] name[50,51] ([51,52] new[52,55] name[56,57] )[57,58] }[59,60] if[61,63] ([64,65] name[65,66] )[66,67] return[68,74] num[75,76] ;[76,77] else[78,82] {[83,84] function[85,93] name[94,95] ([95,96] )[96,97] {[97,98] }[98,99] name[100,101] ([101,102] )[102,103] }[104,105] if[106,108] ([109,110] name[110,111] )[111,112] return[113,119] num[120,121] ;[121,122] else[123,127] comment[128,136|130,134|128,130]/* {[137,138] name[139,140] ([140,141] )[141,142] }[143,144] }[145,146] end=146
```

## parses: tree

```
Program[0,146] sourceType="module"
  body: FunctionDeclaration[0,146]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,146]
      body[0]: IfStatement[15,60]
        test: Identifier[19,20] name="a"
        consequent: ReturnStatement[22,31]
          argument: Literal[29,30] value=1 raw="1"
        alternate: BlockStatement[37,60]
          body[0]: ClassDeclaration[39,49]
            id: Identifier[45,46] name="C"
            body: ClassBody[47,49]
          body[1]: ExpressionStatement[50,58]
            expression: CallExpression[50,58]
              callee: Identifier[50,51] name="g"
              arguments: NewExpression[52,57]
                callee: Identifier[56,57] name="C"
      body[1]: IfStatement[61,105]
        test: Identifier[65,66] name="a"
        consequent: ReturnStatement[68,77]
          argument: Literal[75,76] value=2 raw="2"
        alternate: BlockStatement[83,105]
          body[0]: FunctionDeclaration[85,99]
            id: Identifier[94,95] name="q"
            body: BlockStatement[97,99]
          body[1]: ExpressionStatement[100,103]
            expression: CallExpression[100,103]
              callee: Identifier[100,101] name="q"
      body[2]: IfStatement[106,144]
        test: Identifier[110,111] name="a"
        consequent: ReturnStatement[113,122]
          argument: Literal[120,121] value=3 raw="3"
        alternate: BlockStatement[137,144]
          body: ExpressionStatement[139,142]
            expression: CallExpression[139,142]
              callee: Identifier[139,140] name="h"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  if (a) return 1; else {
    class C {}
    g(new C);
  }
  if (a) return 2; else {
    function q() {}
    q();
  }
  if (a) return 3; else {
    h();
  }
}
```

## prints {"mode":"minify"}: code

```
function f(a){if(a)return 1;else{class C{}g(new C)}if(a)return 2;else{function q(){}q()}if(a)return 3;else{h()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(e){if(e)return 1;g(new class{});if(e)return 2;else{function n(){}n()}if(e)return 3;else/*! c */{h()}}
```

## prints {"mode":"copy"}: code

```
function f(a){ if (a) return 1; else { class C {} g(new C) } if (a) return 2; else { function q(){} q() } if (a) return 3; else /*! c */ { h() } }
```
