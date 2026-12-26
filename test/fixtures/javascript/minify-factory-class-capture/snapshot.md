## tokenizes: tokens

```
name[0,3] name[4,8] =[9,10] num[11,12] ;[12,13] const[14,19] name[20,24] =[25,26] ([27,28] )[28,29] =>[30,32] {[33,34] name[36,39] name[40,45] =[46,47] num[48,49] ;[49,50] return[52,58] ([59,60] name[60,65] )[65,66] =>[67,69] ([70,71] name[71,76] _=[77,79] name[80,85] +/-[86,87] name[88,92] )[92,93] ;[93,94] }[95,96] ;[96,97] class[98,103] name[104,111] {[112,113] name[115,121] name[122,126] =[127,128] name[129,133] ([133,134] )[134,135] ;[135,136] }[137,138] name[139,146] .[146,147] name[147,150] ([150,151] name[151,158] .[158,159] name[159,163] ([163,164] num[164,165] )[165,166] )[166,167] ;[167,168] export[169,175] {[176,177] }[177,178] ;[178,179] end=180
```

## parses: tree

```
Program[0,180] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="let"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,8] name="seed"
      init: Literal[11,12] value=2 raw="2"
  body[1]: VariableDeclaration[14,97] kind="const"
    declarations: VariableDeclarator[20,96]
      id: Identifier[20,24] name="make"
      init: ArrowFunctionExpression[27,96]
        body: BlockStatement[33,96]
          body[0]: VariableDeclaration[36,50] kind="let"
            declarations: VariableDeclarator[40,49]
              id: Identifier[40,45] name="value"
              init: Literal[48,49] value=0 raw="0"
          body[1]: ReturnStatement[52,94]
            argument: ArrowFunctionExpression[59,93] expression
              params: Identifier[60,65] name="delta"
              body: AssignmentExpression[71,92] operator="+="
                left: Identifier[71,76] name="value"
                right: BinaryExpression[80,92] operator="+"
                  left: Identifier[80,85] name="delta"
                  right: Identifier[88,92] name="seed"
  body[2]: ClassDeclaration[98,138]
    id: Identifier[104,111] name="Counter"
    body: ClassBody[112,138]
      body: PropertyDefinition[115,136] static
        key: Identifier[122,126] name="next"
        value: CallExpression[129,135]
          callee: Identifier[129,133] name="make"
  body[3]: ExpressionStatement[139,168]
    expression: CallExpression[139,167]
      callee: MemberExpression[139,150]
        object: Identifier[139,146] name="console"
        property: Identifier[147,150] name="log"
      arguments: CallExpression[151,166]
        callee: MemberExpression[151,163]
          object: Identifier[151,158] name="Counter"
          property: Identifier[159,163] name="next"
        arguments: Literal[164,165] value=1 raw="1"
  body[4]: ExportNamedDeclaration[169,179]
```

## prints {"mode":"beautify"}: code

```
let seed = 2;
const make = () => {
  let value = 0;
  return (delta) => value += delta + seed;
};
class Counter {
  static next=make();
}
console.log(Counter.next(1));
export {};
```

## prints {"mode":"minify"}: code

```
let seed=2;const make=()=>{let value=0;return delta=>value+=delta+seed};class Counter{static next=make()}console.log(Counter.next(1));export{};
```

## prints {"mode":"minify","compress":{"unused":false,"arrows":false},"mangle":false,"module":true}: code

```
let seed=2,make=()=>{let value=0;return delta=>value+=delta+2};class Counter{static next=make()}console.log(Counter.next(1));export{};
```

## prints {"mode":"copy"}: code

```
let seed = 2;
const make = () => {
	let value = 0;
	return (delta) => (value += delta + seed);
};
class Counter {
	static next = make();
}
console.log(Counter.next(1));
export {};

```
