## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] switch[16,22] ([23,24] num[24,25] )[25,26] {[27,28] case[31,35] num[36,37] :[37,38] var[42,45] name[46,47] =[48,49] true[50,54] ;[54,55] break[59,64] ;[64,65] default[68,75] :[75,76] if[80,82] ([83,84] typeof[84,90] name[91,92] ==/!=/===/!==[93,96] string[97,108|98,107]="undefined" )[108,109] name[110,117] .[117,118] name[118,121] ([121,122] num[122,123] )[123,124] ;[124,125] }[127,128] }[129,130] )[130,131] ([131,132] )[132,133] ;[133,134] end=135
```

## parses: tree

```
Program[0,135] sourceType="module"
  body: ExpressionStatement[0,134]
    expression: CallExpression[0,133]
      callee: FunctionExpression[1,130]
        body: BlockStatement[13,130]
          body: SwitchStatement[16,128]
            discriminant: Literal[24,25] value=1 raw="1"
            cases[0]: SwitchCase[31,65]
              test: Literal[36,37] value=0 raw="0"
              consequent[0]: VariableDeclaration[42,55] kind="var"
                declarations: VariableDeclarator[46,54]
                  id: Identifier[46,47] name="a"
                  init: Literal[50,54] value=true raw="true"
              consequent[1]: BreakStatement[59,65]
            cases[1]: SwitchCase[68,125]
              consequent: IfStatement[80,125]
                test: BinaryExpression[84,108] operator="==="
                  left: UnaryExpression[84,92] prefix operator="typeof"
                    argument: Identifier[91,92] name="a"
                  right: Literal[97,108] value="undefined" raw="\"undefined\""
                consequent: ExpressionStatement[110,125]
                  expression: CallExpression[110,124]
                    callee: MemberExpression[110,121]
                      object: Identifier[110,117] name="console"
                      property: Identifier[118,121] name="log"
                    arguments: Literal[122,123] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    switch (1) {
      case 0:
        var a = true;
        break;
      default:
        if (typeof a === "undefined") console.log(1);
    }
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){switch(1){case 0:var a=true;break;default:if(typeof a==="undefined")console.log(1)}})();
```

## prints {"mode":"minify","compress":{},"ecma":2020,"mangle":false}: code

```
console.log(1);
```

## prints {"mode":"copy"}: code

```
(function () {
	switch (1) {
		case 0:
			var a = true;
			break;
		default:
			if (typeof a === "undefined") console.log(1);
	}
})();

```
