## tokenizes: tokens

```
comment[0,65|2,65|0,2]// ([66,67] function[67,75] ([76,77] )[77,78] {[79,80] var[82,85] name[86,91] =[92,93] function[94,102] ([103,104] )[104,105] {[106,107] }[107,108] ;[108,109] if[111,113] ([114,115] name[115,116] )[116,117] name[118,121] ([121,122] num[122,123] )[123,124] ;[124,125] else[127,131] if[132,134] ([135,136] name[136,137] )[137,138] name[139,144] ([144,145] )[145,146] ;[146,147] name[149,152] ([152,153] num[153,154] )[154,155] ;[155,156] var[158,161] name[162,168] =[169,170] function[171,179] ([180,181] )[181,182] {[183,184] }[184,185] ;[185,186] if[188,190] ([191,192] name[192,193] )[193,194] {[195,196] if[199,201] ([202,203] name[203,204] )[204,205] name[206,212] ([212,213] )[213,214] ;[214,215] }[217,218] else[219,223] name[224,227] ([227,228] num[228,229] )[229,230] ;[230,231] }[232,233] )[233,234] ([234,235] )[235,236] ;[236,237] end=238
```

## parses: tree

```
Program[0,238] sourceType="module"
  body: ExpressionStatement[66,237]
    expression: CallExpression[66,236]
      callee: FunctionExpression[67,233]
        body: BlockStatement[79,233]
          body[0]: VariableDeclaration[82,109] kind="var"
            declarations: VariableDeclarator[86,108]
              id: Identifier[86,91] name="first"
              init: FunctionExpression[94,108]
                body: BlockStatement[106,108]
          body[1]: IfStatement[111,147]
            test: Identifier[115,116] name="a"
            consequent: ExpressionStatement[118,125]
              expression: CallExpression[118,124]
                callee: Identifier[118,121] name="run"
                arguments: Literal[122,123] value=1 raw="1"
            alternate: IfStatement[132,147]
              test: Identifier[136,137] name="b"
              consequent: ExpressionStatement[139,147]
                expression: CallExpression[139,146]
                  callee: Identifier[139,144] name="first"
          body[2]: ExpressionStatement[149,156]
            expression: CallExpression[149,155]
              callee: Identifier[149,152] name="run"
              arguments: Literal[153,154] value=2 raw="2"
          body[3]: VariableDeclaration[158,186] kind="var"
            declarations: VariableDeclarator[162,185]
              id: Identifier[162,168] name="second"
              init: FunctionExpression[171,185]
                body: BlockStatement[183,185]
          body[4]: IfStatement[188,231]
            test: Identifier[192,193] name="a"
            consequent: BlockStatement[195,218]
              body: IfStatement[199,215]
                test: Identifier[203,204] name="b"
                consequent: ExpressionStatement[206,215]
                  expression: CallExpression[206,214]
                    callee: Identifier[206,212] name="second"
            alternate: ExpressionStatement[224,231]
              expression: CallExpression[224,230]
                callee: Identifier[224,227] name="run"
                arguments: Literal[228,229] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var first = function () {};
    if (a) run(1); else if (b) first();
    run(2);
    var second = function () {};
    if (a) {
      if (b) second();
    } else run(3);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var first=function(){};if(a)run(1);else if(b)first();run(2);var second=function(){};if(a){if(b)second()}else run(3)})();
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
a?run(1):b,run(2),a?b:run(3);
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":false}: code

```
a?run(1):b,run(2),a?b:run(3);
```

## prints {"mode":"copy"}: code

```
// A function running nothing, moved to its one call in a branch.
(function () {
	var first = function () {};
	if (a) run(1);
	else if (b) first();
	run(2);
	var second = function () {};
	if (a) {
		if (b) second();
	} else run(3);
})();

```
