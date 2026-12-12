## tokenizes: tokens

```
name[0,3] =[4,5] comment[6,25|8,23|6,8]/* ([26,27] comment[27,46|29,44|27,29]/* ([47,48] name[48,51] )[51,52] .[52,53] name[53,56] )[57,58] ;[58,59] const[61,66] name[67,74] =[75,76] comment[77,106|79,104|77,79]/* ([107,108] comment[110,132|112,130|110,112]/* ([134,135] function[135,143] name[144,147] ([147,148] )[148,149] {[150,151] throw[154,159] new[160,163] name[164,169] ([169,170] string[170,207|171,206]="Internal error: Illegal constructor" )[207,208] ;[208,209] }[211,212] )[212,213] )[214,215] ;[215,216] end=217
```

## parses: tree

```
Program[0,217] sourceType="module"
  body[0]: ExpressionStatement[0,59]
    expression: AssignmentExpression[0,58] operator="="
      left: Identifier[0,3] name="foo"
      right: MemberExpression[47,56]
        object: Identifier[48,51] name="baz"
        property: Identifier[53,56] name="bar"
  body[1]: VariableDeclaration[61,216] kind="const"
    declarations: VariableDeclarator[67,215]
      id: Identifier[67,74] name="BarImpl"
      init: FunctionExpression[135,212]
        id: Identifier[144,147] name="Bar"
        body: BlockStatement[150,212]
          body: ThrowStatement[154,209]
            argument: NewExpression[160,208]
              callee: Identifier[164,169] name="Error"
              arguments: Literal[170,207] value="Internal error: Illegal constructor" raw="\"Internal error: Illegal constructor\""
```

## prints {"mode":"beautify"}: code

```
foo = baz.bar;
const BarImpl =
  function Bar() {
    throw new Error("Internal error: Illegal constructor");
  };
```

## prints {"mode":"minify"}: code

```
foo=baz.bar;const BarImpl=function Bar(){throw new Error("Internal error: Illegal constructor")};
```

## prints {"mode":"copy"}: code

```
foo = /** @type {!Foo} */ (/** @type {!Baz} */ (baz).bar );

const BarImpl = /** @type {BarConstructor} */ (
	/** @type {unknown} */
	(function Bar() {
		throw new Error("Internal error: Illegal constructor");
	})
);

```
