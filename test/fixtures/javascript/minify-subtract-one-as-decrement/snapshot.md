## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[4,6] {[7,8] name[10,13] name[14,19] =[20,21] num[22,23] ;[23,24] const[26,31] name[32,35] =[36,37] {[38,39] name[40,45] :[45,46] num[47,48] }[49,50] ;[50,51] name[53,58] _=[59,61] num[62,63] ;[63,64] name[66,69] .[69,70] name[70,75] _=[76,78] +/-[79,80] num[80,81] ;[81,82] const[84,89] name[90,95] =[96,97] [[98,99] num[99,101] +/-[102,103] ([104,105] name[105,110] _=[111,113] num[114,115] )[115,116] ,[116,117] name[118,123] </>/<=/>=[124,125] num[126,127] &&[128,130] ([131,132] name[132,135] .[135,136] name[136,141] _=[142,144] num[145,146] )[146,147] ][147,148] ;[148,149] name[151,154] name[155,159] =[160,161] string[162,165|163,164]="4" ;[165,166] name[168,172] _=[173,175] num[176,177] ;[177,178] name[180,187] .[187,188] name[188,191] ([191,192] name[192,197] ,[197,198] name[199,202] .[202,203] name[203,208] ,[208,209] name[210,215] ,[215,216] name[217,221] ,[221,222] ([223,224] name[224,229] _=[230,232] num[233,234] )[234,235] .[235,236] name[236,243] ([243,244] num[244,245] )[245,246] )[246,247] ;[247,248] }[249,250] )[250,251] ([251,252] )[252,253] ;[253,254] end=255
```

## parses: tree

```
Program[0,255] sourceType="module"
  body: ExpressionStatement[0,254]
    expression: CallExpression[0,253]
      callee: ArrowFunctionExpression[1,250]
        body: BlockStatement[7,250]
          body[0]: VariableDeclaration[10,24] kind="let"
            declarations: VariableDeclarator[14,23]
              id: Identifier[14,19] name="count"
              init: Literal[22,23] value=3 raw="3"
          body[1]: VariableDeclaration[26,51] kind="const"
            declarations: VariableDeclarator[32,50]
              id: Identifier[32,35] name="box"
              init: ObjectExpression[38,50]
                properties: Property[40,48] kind="init"
                  key: Identifier[40,45] name="value"
                  value: Literal[47,48] value=5 raw="5"
          body[2]: ExpressionStatement[53,64]
            expression: AssignmentExpression[53,63] operator="-="
              left: Identifier[53,58] name="count"
              right: Literal[62,63] value=1 raw="1"
          body[3]: ExpressionStatement[66,82]
            expression: AssignmentExpression[66,81] operator="-="
              left: MemberExpression[66,75]
                object: Identifier[66,69] name="box"
                property: Identifier[70,75] name="value"
              right: UnaryExpression[79,81] prefix operator="-"
                argument: Literal[80,81] value=1 raw="1"
          body[4]: VariableDeclaration[84,149] kind="const"
            declarations: VariableDeclarator[90,148]
              id: Identifier[90,95] name="shown"
              init: ArrayExpression[98,148]
                elements[0]: BinaryExpression[99,116] operator="-"
                  left: Literal[99,101] value=10 raw="10"
                  right: AssignmentExpression[105,115] operator="-="
                    left: Identifier[105,110] name="count"
                    right: Literal[114,115] value=1 raw="1"
                elements[1]: LogicalExpression[118,147] operator="&&"
                  left: BinaryExpression[118,127] operator=">"
                    left: Identifier[118,123] name="count"
                    right: Literal[126,127] value=0 raw="0"
                  right: AssignmentExpression[132,146] operator="-="
                    left: MemberExpression[132,141]
                      object: Identifier[132,135] name="box"
                      property: Identifier[136,141] name="value"
                    right: Literal[145,146] value=1 raw="1"
          body[5]: VariableDeclaration[151,166] kind="let"
            declarations: VariableDeclarator[155,165]
              id: Identifier[155,159] name="text"
              init: Literal[162,165] value="4" raw="\"4\""
          body[6]: ExpressionStatement[168,178]
            expression: AssignmentExpression[168,177] operator="-="
              left: Identifier[168,172] name="text"
              right: Literal[176,177] value=1 raw="1"
          body[7]: ExpressionStatement[180,248]
            expression: CallExpression[180,247]
              callee: MemberExpression[180,191]
                object: Identifier[180,187] name="console"
                property: Identifier[188,191] name="log"
              arguments[0]: Identifier[192,197] name="count"
              arguments[1]: MemberExpression[199,208]
                object: Identifier[199,202] name="box"
                property: Identifier[203,208] name="value"
              arguments[2]: Identifier[210,215] name="shown"
              arguments[3]: Identifier[217,221] name="text"
              arguments[4]: CallExpression[223,246]
                callee: MemberExpression[223,243]
                  object: AssignmentExpression[224,234] operator="-="
                    left: Identifier[224,229] name="count"
                    right: Literal[233,234] value=1 raw="1"
                  property: Identifier[236,243] name="toFixed"
                arguments: Literal[244,245] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    let count = 3;
    const box = { value: 5 };
    count -= 1;
    box.value -= -1;
    const shown = [10 - (count -= 1), count > 0 && (box.value -= 1)];
    let text = "4";
    text -= 1;
    console.log(count, box.value, shown, text, (count -= 1).toFixed(1));
  }
)();
```

## prints {"mode":"minify"}: code

```
(()=>{let count=3;const box={value:5};count-=1;box.value-=-1;const shown=[10-(count-=1),count>0&&(box.value-=1)];let text="4";text-=1;console.log(count,box.value,shown,text,(count-=1).toFixed(1))})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
{let count=3,box={value:5};--count,++box.value;let shown=[10- --count,count>0&&--box.value];console.log(count,box.value,shown,3,(--count).toFixed(1))}
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
{let count=3,box={value:5};--count,++box.value;let shown=[10- --count,count>0&&--box.value];console.log(count,box.value,shown,3,(--count).toFixed(1))}
```

## prints {"mode":"copy"}: code

```
(() => {
	let count = 3;
	const box = { value: 5 };
	count -= 1;
	box.value -= -1;
	const shown = [10 - (count -= 1), count > 0 && (box.value -= 1)];
	let text = "4";
	text -= 1;
	console.log(count, box.value, shown, text, (count -= 1).toFixed(1));
})();

```
