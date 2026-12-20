## tokenizes: tokens

```
const[0,5] name[6,12] =[13,14] ([15,16] name[16,21] )[21,22] =>[23,25] {[26,27] return[29,35] name[36,43] ([43,44] name[44,49] )[49,50] ;[50,51] }[52,53] ;[53,54] const[55,60] name[61,69] =[70,71] ([72,73] name[73,78] )[78,79] =>[80,82] {[83,84] return[86,92] name[93,100] ([100,101] name[101,106] </>/<=/>=[107,108] num[109,110] )[110,111] ;[111,112] }[113,114] ;[114,115] const[116,121] name[122,128] =[129,130] ([131,132] )[132,133] =>[134,136] {[137,138] return[140,146] name[147,154] ([154,155] {[155,156] }[156,157] )[157,158] ;[158,159] }[160,161] ;[161,162] name[163,170] .[170,171] name[171,174] ([174,175] name[175,181] ([181,182] num[182,183] )[183,184] ,[184,185] name[186,192] ([192,193] string[193,196|194,195]="a" )[196,197] ,[197,198] name[199,207] ([207,208] num[208,209] )[209,210] ,[210,211] name[212,220] ([220,221] num[221,222] )[222,223] ,[223,224] name[225,231] ([231,232] )[232,233] )[233,234] ;[234,235] end=236
```

## parses: tree

```
Program[0,236] sourceType="module"
  body[0]: VariableDeclaration[0,54] kind="const"
    declarations: VariableDeclarator[6,53]
      id: Identifier[6,12] name="truthy"
      init: ArrowFunctionExpression[15,53]
        params: Identifier[16,21] name="value"
        body: BlockStatement[26,53]
          body: ReturnStatement[29,51]
            argument: CallExpression[36,50]
              callee: Identifier[36,43] name="Boolean"
              arguments: Identifier[44,49] name="value"
  body[1]: VariableDeclaration[55,115] kind="const"
    declarations: VariableDeclarator[61,114]
      id: Identifier[61,69] name="compared"
      init: ArrowFunctionExpression[72,114]
        params: Identifier[73,78] name="value"
        body: BlockStatement[83,114]
          body: ReturnStatement[86,112]
            argument: CallExpression[93,111]
              callee: Identifier[93,100] name="Boolean"
              arguments: BinaryExpression[101,110] operator=">"
                left: Identifier[101,106] name="value"
                right: Literal[109,110] value=1 raw="1"
  body[2]: VariableDeclaration[116,162] kind="const"
    declarations: VariableDeclarator[122,161]
      id: Identifier[122,128] name="object"
      init: ArrowFunctionExpression[131,161]
        body: BlockStatement[137,161]
          body: ReturnStatement[140,159]
            argument: CallExpression[147,158]
              callee: Identifier[147,154] name="Boolean"
              arguments: ObjectExpression[155,157]
  body[3]: ExpressionStatement[163,235]
    expression: CallExpression[163,234]
      callee: MemberExpression[163,174]
        object: Identifier[163,170] name="console"
        property: Identifier[171,174] name="log"
      arguments[0]: CallExpression[175,184]
        callee: Identifier[175,181] name="truthy"
        arguments: Literal[182,183] value=0 raw="0"
      arguments[1]: CallExpression[186,197]
        callee: Identifier[186,192] name="truthy"
        arguments: Literal[193,196] value="a" raw="\"a\""
      arguments[2]: CallExpression[199,210]
        callee: Identifier[199,207] name="compared"
        arguments: Literal[208,209] value=2 raw="2"
      arguments[3]: CallExpression[212,223]
        callee: Identifier[212,220] name="compared"
        arguments: Literal[221,222] value=0 raw="0"
      arguments[4]: CallExpression[225,233]
        callee: Identifier[225,231] name="object"
```

## prints {"mode":"beautify"}: code

```
const truthy = (value) => Boolean(value);
const compared = (value) => Boolean(value > 1);
const object = () => Boolean({});
console.log(truthy(0), truthy("a"), compared(2), compared(0), object());
```

## prints {"mode":"minify"}: code

```
const truthy=value=>Boolean(value);const compared=value=>Boolean(value>1);const object=()=>Boolean({});console.log(truthy(0),truthy("a"),compared(2),compared(0),object());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const truthy=value=>!!value,compared=value=>value>1,object=()=>!0;console.log(truthy(0),truthy("a"),compared(2),compared(0),object());
```

## prints {"mode":"copy"}: code

```
const truthy = (value) => {
	return Boolean(value);
};
const compared = (value) => {
	return Boolean(value > 1);
};
const object = () => {
	return Boolean({});
};
console.log(truthy(0), truthy("a"), compared(2), compared(0), object());

```
