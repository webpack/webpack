## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] ([13,14] )[14,15] =>[16,18] {[19,20] name[22,25] name[26,31] =[32,33] num[34,35] ;[35,36] return[38,44] ([45,46] name[46,47] )[47,48] =>[49,51] ([52,53] name[53,58] _=[59,61] name[62,63] )[63,64] ;[64,65] }[66,67] ;[67,68] class[69,74] name[75,82] {[83,84] name[86,89] =[90,91] name[92,96] ([96,97] )[97,98] ;[98,99] }[100,101] name[102,109] .[109,110] name[110,113] ([113,114] new[114,117] name[118,125] ([125,126] )[126,127] .[127,128] name[128,131] ([131,132] num[132,133] )[133,134] ,[134,135] name[136,140] ([140,141] string[141,154|142,153]="typeof make" )[154,155] )[155,156] ;[156,157] export[158,164] {[165,166] }[166,167] ;[167,168] end=169
```

## parses: tree

```
Program[0,169] sourceType="module"
  body[0]: VariableDeclaration[0,68] kind="const"
    declarations: VariableDeclarator[6,67]
      id: Identifier[6,10] name="make"
      init: ArrowFunctionExpression[13,67]
        body: BlockStatement[19,67]
          body[0]: VariableDeclaration[22,36] kind="let"
            declarations: VariableDeclarator[26,35]
              id: Identifier[26,31] name="value"
              init: Literal[34,35] value=0 raw="0"
          body[1]: ReturnStatement[38,65]
            argument: ArrowFunctionExpression[45,64] expression
              params: Identifier[46,47] name="n"
              body: AssignmentExpression[53,63] operator="+="
                left: Identifier[53,58] name="value"
                right: Identifier[62,63] name="n"
  body[1]: ClassDeclaration[69,101]
    id: Identifier[75,82] name="Counter"
    body: ClassBody[83,101]
      body: PropertyDefinition[86,99]
        key: Identifier[86,89] name="add"
        value: CallExpression[92,98]
          callee: Identifier[92,96] name="make"
  body[2]: ExpressionStatement[102,157]
    expression: CallExpression[102,156]
      callee: MemberExpression[102,113]
        object: Identifier[102,109] name="console"
        property: Identifier[110,113] name="log"
      arguments[0]: CallExpression[114,134]
        callee: MemberExpression[114,131]
          object: NewExpression[114,127]
            callee: Identifier[118,125] name="Counter"
          property: Identifier[128,131] name="add"
        arguments: Literal[132,133] value=1 raw="1"
      arguments[1]: CallExpression[136,155]
        callee: Identifier[136,140] name="eval"
        arguments: Literal[141,154] value="typeof make" raw="\"typeof make\""
  body[3]: ExportNamedDeclaration[158,168]
```

## prints {"mode":"beautify"}: code

```
const make = () => {
  let value = 0;
  return (n) => value += n;
};
class Counter {
  add=make();
}
console.log((new Counter()).add(1), eval("typeof make"));
export {};
```

## prints {"mode":"minify"}: code

```
const make=()=>{let value=0;return n=>value+=n};class Counter{add=make()}console.log((new Counter).add(1),eval("typeof make"));export{};
```

## prints {"mode":"minify","compress":{"unused":false,"arrows":false},"mangle":false,"module":true}: code

```
const make=()=>{let value=0;return n=>value+=n};class Counter{add=make()}console.log((new Counter).add(1),eval("typeof make"));export{};
```

## prints {"mode":"copy"}: code

```
const make = () => {
	let value = 0;
	return (n) => (value += n);
};
class Counter {
	add = make();
}
console.log(new Counter().add(1), eval("typeof make"));
export {};

```
