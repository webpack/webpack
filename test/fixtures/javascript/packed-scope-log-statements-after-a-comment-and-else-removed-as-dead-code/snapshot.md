## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] name[18,19] )[19,20] {[21,22] if[24,26] ([27,28] name[28,29] )[29,30] {[31,32] name[35,36] ([36,37] )[37,38] ;[38,39] }[41,42] else[43,47] {[48,49] const[52,57] {[58,59] name[60,61] }[62,63] =[64,65] name[66,67] ;[67,68] name[71,72] ([72,73] name[73,74] )[74,75] ;[75,76] }[78,79] comment[81,93|83,93|81,83]// name[95,96] .[96,97] name[97,104] ([104,105] ([105,106] name[106,107] )[107,108] =>[109,111] name[112,113] ([113,114] name[114,115] )[115,116] )[116,117] ;[117,118] }[119,120] end=121
```

## parses: tree

```
Program[0,121] sourceType="module"
  body: ExportNamedDeclaration[0,120]
    declaration: FunctionDeclaration[7,120]
      id: Identifier[16,17] name="f"
      params: Identifier[18,19] name="g"
      body: BlockStatement[21,120]
        body[0]: IfStatement[24,79]
          test: Identifier[28,29] name="g"
          consequent: BlockStatement[31,42]
            body: ExpressionStatement[35,39]
              expression: CallExpression[35,38]
                callee: Identifier[35,36] name="h"
          alternate: BlockStatement[48,79]
            body[0]: VariableDeclaration[52,68] kind="const"
              declarations: VariableDeclarator[58,67]
                id: ObjectPattern[58,63]
                  properties: Property[60,61] shorthand kind="init"
                    key: Identifier[60,61] name="a"
                    value: Identifier[60,61] name="a"
                init: Identifier[66,67] name="g"
            body[1]: ExpressionStatement[71,76]
              expression: CallExpression[71,75]
                callee: Identifier[71,72] name="h"
                arguments: Identifier[73,74] name="a"
        body[1]: ExpressionStatement[95,118]
          expression: CallExpression[95,117]
            callee: MemberExpression[95,104]
              object: Identifier[95,96] name="g"
              property: Identifier[97,104] name="forEach"
            arguments: ArrowFunctionExpression[105,116] expression
              params: Identifier[106,107] name="x"
              body: CallExpression[112,116]
                callee: Identifier[112,113] name="h"
                arguments: Identifier[114,115] name="x"
```

## prints {"mode":"beautify"}: code

```
export function f(g) {
  if (g) {
    h();
  } else {
    const { a } = g;
    h(a);
  }
  g.forEach((x) => h(x));
}
```

## prints {"mode":"minify"}: code

```
export function f(g){if(g){h()}else{const{a}=g;h(a)}g.forEach(x=>h(x))}
```

## prints {"mode":"copy"}: code

```
export function f(g) {
	if (g) {
		h();
	} else {
		const { a } = g;
		h(a);
	}
	// a comment
	g.forEach((x) => h(x));
}

```
