## tokenizes: tokens

```
([0,1] class[1,6] {[6,7] name[7,13] {[13,14] [[14,15] num[15,16] ][16,17] ;[17,18] name[18,21] name[22,23] ;[23,24] const[24,29] name[30,31] =[31,32] num[32,33] ;[33,34] var[34,37] name[38,39] ;[39,40] function[40,48] name[49,50] ([50,51] )[51,52] {[52,53] }[53,54] ([54,55] function[55,63] ([63,64] )[64,65] {[65,66] }[66,67] )[67,68] ;[68,69] ([69,70] )[70,71] =>[71,73] {[73,74] }[74,75] ;[75,76] ;[76,77] class[77,82] name[83,84] {[84,85] }[85,86] }[86,87] }[87,88] )[88,89] end=89
```

## parses: tree

```
Program[0,89] sourceType="module"
  body: ExpressionStatement[0,89]
    expression: ClassExpression[1,88]
      body: ClassBody[6,88]
        body: StaticBlock[7,87]
          body[0]: ExpressionStatement[14,18]
            expression: ArrayExpression[14,17]
              elements: Literal[15,16] value=1 raw="1"
          body[1]: VariableDeclaration[18,24] kind="let"
            declarations: VariableDeclarator[22,23]
              id: Identifier[22,23] name="x"
          body[2]: VariableDeclaration[24,34] kind="const"
            declarations: VariableDeclarator[30,33]
              id: Identifier[30,31] name="y"
              init: Literal[32,33] value=1 raw="1"
          body[3]: VariableDeclaration[34,40] kind="var"
            declarations: VariableDeclarator[38,39]
              id: Identifier[38,39] name="z"
          body[4]: FunctionDeclaration[40,54]
            id: Identifier[49,50] name="f"
            body: BlockStatement[52,54]
          body[5]: ExpressionStatement[54,69]
            expression: FunctionExpression[55,67]
              body: BlockStatement[65,67]
          body[6]: ExpressionStatement[69,76]
            expression: ArrowFunctionExpression[69,75]
              body: BlockStatement[73,75]
          body[7]: EmptyStatement[76,77]
          body[8]: ClassDeclaration[77,86]
            id: Identifier[83,84] name="D"
            body: ClassBody[84,86]
```

## prints {"mode":"beautify"}: code

```
(
  class {
    static {
      [1];
      let x;
      const y = 1;
      var z;
      function f() {}
      (function () {});
      () => {};
      class D {}
    }
  }
);
```

## prints {"mode":"minify"}: code

```
(class{static{[1];let x;const y=1;var z;function f(){}(function(){});()=>{};class D{}}});
```

## prints {"mode":"copy"}: code

```
(class{static{[1];let x;const y=1;var z;function f(){}(function(){});()=>{};;class D{}}})
```
