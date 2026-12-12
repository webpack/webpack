## tokenizes: tokens

```
name[0,1] =[2,3] [[4,5] ([7,8] )[8,9] =>[10,12] void[13,17] num[18,19] ,[19,20] ([22,23] )[23,24] =>[25,27] name[28,37] ,[37,38] ([40,41] )[41,42] =>[43,45] {[46,47] return[50,56] void[57,61] num[62,63] ;[63,64] }[66,67] ,[67,68] ([70,71] name[71,72] )[72,73] =>[74,76] void[77,81] num[82,83] ,[83,84] ([86,87] )[87,88] =>[89,91] void[92,96] name[97,98] ([98,99] )[99,100] ,[100,101] ([103,104] )[104,105] =>[106,108] name[109,110] ][111,112] ;[112,113] end=114
```

## parses: tree

```
Program[0,114] sourceType="module"
  body: ExpressionStatement[0,113]
    expression: AssignmentExpression[0,112] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[4,112]
        elements[0]: ArrowFunctionExpression[7,19] expression
          body: UnaryExpression[13,19] prefix operator="void"
            argument: Literal[18,19] value=0 raw="0"
        elements[1]: ArrowFunctionExpression[22,37] expression
          body: Identifier[28,37] name="undefined"
        elements[2]: ArrowFunctionExpression[40,67]
          body: BlockStatement[46,67]
            body: ReturnStatement[50,64]
              argument: UnaryExpression[57,63] prefix operator="void"
                argument: Literal[62,63] value=0 raw="0"
        elements[3]: ArrowFunctionExpression[70,83] expression
          params: Identifier[71,72] name="a"
          body: UnaryExpression[77,83] prefix operator="void"
            argument: Literal[82,83] value=0 raw="0"
        elements[4]: ArrowFunctionExpression[86,100] expression
          body: UnaryExpression[92,100] prefix operator="void"
            argument: CallExpression[97,100]
              callee: Identifier[97,98] name="f"
        elements[5]: ArrowFunctionExpression[103,110] expression
          body: Identifier[109,110] name="g"
```

## prints {"mode":"beautify"}: code

```
x =
  [
    () => void 0,
    () => undefined,
    () => void 0,
    a => void 0,
    () => void f(),
    () => g
  ];
```

## prints {"mode":"minify"}: code

```
x=[()=>void 0,()=>undefined,()=>void 0,a=>void 0,()=>void f(),()=>g];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=[()=>{},()=>{},()=>{},d=>{},()=>void f(),()=>g];
```

## prints {"mode":"copy"}: code

```
x = [
	() => void 0,
	() => undefined,
	() => {
		return void 0;
	},
	(a) => void 0,
	() => void f(),
	() => g
];

```
