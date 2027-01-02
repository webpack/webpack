## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] name[12,16] =>[17,19] name[20,27] .[27,28] name[28,31] ([31,32] name[32,36] )[36,37] ;[37,38] ([40,41] ([41,42] )[42,43] =>[44,46] {[47,48] ([50,51] ([51,52] )[52,53] =>[54,56] {[57,58] const[61,66] name[67,73] =[74,75] num[76,77] ;[77,78] ([81,82] ([82,83] )[83,84] =>[85,87] {[88,89] name[93,96] name[97,102] =[103,104] num[105,106] ;[106,107] name[111,114] ([114,115] string[115,122|116,121]="inner" )[122,123] ;[123,124] }[127,128] )[128,129] ([129,130] )[130,131] ;[131,132] name[135,138] ([138,139] string[139,147|140,146]="middle" )[147,148] ;[148,149] }[151,152] )[152,153] ([153,154] )[154,155] ;[155,156] name[158,161] ([161,162] string[162,169|163,168]="outer" )[169,170] ;[170,171] }[172,173] )[173,174] ([174,175] )[175,176] ;[176,177] ([178,179] ([179,180] )[180,181] =>[182,184] {[185,186] const[188,193] name[194,198] =[199,200] name[201,205] .[205,206] name[206,212] ([212,213] )[213,214] ;[214,215] name[217,220] ([220,221] typeof[221,227] name[228,232] )[232,233] ;[233,234] name[236,239] ([239,240] typeof[240,246] name[247,251] )[251,252] ;[252,253] }[254,255] )[255,256] ([256,257] )[257,258] ;[258,259] end=260
```

## parses: tree

```
Program[0,260] sourceType="module"
  body[0]: VariableDeclaration[0,38] kind="const"
    declarations: VariableDeclarator[6,37]
      id: Identifier[6,9] name="run"
      init: ArrowFunctionExpression[12,37] expression
        params: Identifier[12,16] name="name"
        body: CallExpression[20,37]
          callee: MemberExpression[20,31]
            object: Identifier[20,27] name="console"
            property: Identifier[28,31] name="log"
          arguments: Identifier[32,36] name="name"
  body[1]: ExpressionStatement[40,177]
    expression: CallExpression[40,176]
      callee: ArrowFunctionExpression[41,173]
        body: BlockStatement[47,173]
          body[0]: ExpressionStatement[50,156]
            expression: CallExpression[50,155]
              callee: ArrowFunctionExpression[51,152]
                body: BlockStatement[57,152]
                  body[0]: VariableDeclaration[61,78] kind="const"
                    declarations: VariableDeclarator[67,77]
                      id: Identifier[67,73] name="unread"
                      init: Literal[76,77] value=1 raw="1"
                  body[1]: ExpressionStatement[81,132]
                    expression: CallExpression[81,131]
                      callee: ArrowFunctionExpression[82,128]
                        body: BlockStatement[88,128]
                          body[0]: VariableDeclaration[93,107] kind="let"
                            declarations: VariableDeclarator[97,106]
                              id: Identifier[97,102] name="other"
                              init: Literal[105,106] value=2 raw="2"
                          body[1]: ExpressionStatement[111,124]
                            expression: CallExpression[111,123]
                              callee: Identifier[111,114] name="run"
                              arguments: Literal[115,122] value="inner" raw="\"inner\""
                  body[2]: ExpressionStatement[135,149]
                    expression: CallExpression[135,148]
                      callee: Identifier[135,138] name="run"
                      arguments: Literal[139,147] value="middle" raw="\"middle\""
          body[1]: ExpressionStatement[158,171]
            expression: CallExpression[158,170]
              callee: Identifier[158,161] name="run"
              arguments: Literal[162,169] value="outer" raw="\"outer\""
  body[2]: ExpressionStatement[178,259]
    expression: CallExpression[178,258]
      callee: ArrowFunctionExpression[179,255]
        body: BlockStatement[185,255]
          body[0]: VariableDeclaration[188,215] kind="const"
            declarations: VariableDeclarator[194,214]
              id: Identifier[194,198] name="kept"
              init: CallExpression[201,214]
                callee: MemberExpression[201,212]
                  object: Identifier[201,205] name="Math"
                  property: Identifier[206,212] name="random"
          body[1]: ExpressionStatement[217,234]
            expression: CallExpression[217,233]
              callee: Identifier[217,220] name="run"
              arguments: UnaryExpression[221,232] prefix operator="typeof"
                argument: Identifier[228,232] name="kept"
          body[2]: ExpressionStatement[236,253]
            expression: CallExpression[236,252]
              callee: Identifier[236,239] name="run"
              arguments: UnaryExpression[240,251] prefix operator="typeof"
                argument: Identifier[247,251] name="kept"
```

## prints {"mode":"beautify"}: code

```
const run = (name) => console.log(name);

(
  () => {
    (
      () => {
        const unread = 1;
        (
          () => {
            let other = 2;
            run("inner");
          }
        )();
        run("middle");
      }
    )();
    run("outer");
  }
)();
(
  () => {
    const kept = Math.random();
    run(typeof kept);
    run(typeof kept);
  }
)();
```

## prints {"mode":"minify"}: code

```
const run=name=>console.log(name);(()=>{(()=>{const unread=1;(()=>{let other=2;run("inner")})();run("middle")})();run("outer")})();(()=>{const kept=Math.random();run(typeof kept);run(typeof kept)})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const run=name=>console.log(name);run("inner"),run("middle"),run("outer");{let kept=Math.random();run(typeof kept),run(typeof kept)}
```

## prints {"mode":"minify","ecma":2022,"compress":{"passes":2},"mangle":true}: code

```
const run=n=>console.log(n);run(`inner`),run(`middle`),run(`outer`);{let n=Math.random();run(typeof n),run(typeof n)}
```

## prints {"mode":"copy"}: code

```
const run = name => console.log(name);

(() => {
	(() => {
		const unread = 1;
		(() => {
			let other = 2;
			run("inner");
		})();
		run("middle");
	})();
	run("outer");
})();
(() => {
	const kept = Math.random();
	run(typeof kept);
	run(typeof kept);
})();

```
