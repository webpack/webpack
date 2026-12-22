## tokenizes: tokens

```
const[0,5] name[6,9] =[9,10] string[10,15|11,14]="FOO" ,[15,16] name[16,17] =[17,18] string[18,29|19,28]="__proto__" ,[29,30] name[30,31] =[31,32] string[32,45|33,44]="constructor" ,[45,46] name[46,47] =[47,48] num[48,50] ;[50,51] class[51,56] name[57,58] {[58,59] [[59,60] name[60,63] ][63,64] =[64,65] num[65,66] ;[66,67] name[67,73] name[74,77] [[77,78] name[78,81] ][81,82] ([82,83] )[83,84] {[84,85] return[85,91] num[92,93] }[93,94] [[94,95] name[95,96] ][96,97] ([97,98] )[98,99] {[99,100] }[100,101] }[101,102] name[102,109] .[109,110] name[110,113] ([113,114] new[114,117] name[118,119] ,[119,120] {[120,121] [[121,122] name[122,125] ][125,126] :[126,127] num[127,128] ,[128,129] [[129,130] name[130,131] ][131,132] :[132,133] num[133,134] ,[134,135] [[135,136] name[136,137] ][137,138] :[138,139] num[139,140] }[140,141] )[141,142] end=142
```

## parses: tree

```
Program[0,142] sourceType="module"
  body[0]: VariableDeclaration[0,51] kind="const"
    declarations[0]: VariableDeclarator[6,15]
      id: Identifier[6,9] name="key"
      init: Literal[10,15] value="FOO" raw="\"FOO\""
    declarations[1]: VariableDeclarator[16,29]
      id: Identifier[16,17] name="p"
      init: Literal[18,29] value="__proto__" raw="\"__proto__\""
    declarations[2]: VariableDeclarator[30,45]
      id: Identifier[30,31] name="c"
      init: Literal[32,45] value="constructor" raw="\"constructor\""
    declarations[3]: VariableDeclarator[46,50]
      id: Identifier[46,47] name="n"
      init: Literal[48,50] value=12 raw="12"
  body[1]: ClassDeclaration[51,102]
    id: Identifier[57,58] name="X"
    body: ClassBody[58,102]
      body[0]: PropertyDefinition[59,67] computed
        key: Identifier[60,63] name="key"
        value: Literal[65,66] value=1 raw="1"
      body[1]: MethodDefinition[67,94] computed static kind="get"
        key: Identifier[78,81] name="key"
        value: FunctionExpression[82,94]
          body: BlockStatement[84,94]
            body: ReturnStatement[85,93]
              argument: Literal[92,93] value=2 raw="2"
      body[2]: MethodDefinition[94,101] computed kind="method"
        key: Identifier[95,96] name="c"
        value: FunctionExpression[97,101]
          body: BlockStatement[99,101]
  body[2]: ExpressionStatement[102,142]
    expression: CallExpression[102,142]
      callee: MemberExpression[102,113]
        object: Identifier[102,109] name="console"
        property: Identifier[110,113] name="log"
      arguments[0]: NewExpression[114,119]
        callee: Identifier[118,119] name="X"
      arguments[1]: ObjectExpression[120,141]
        properties[0]: Property[121,128] computed kind="init"
          key: Identifier[122,125] name="key"
          value: Literal[127,128] value=1 raw="1"
        properties[1]: Property[129,134] computed kind="init"
          key: Identifier[130,131] name="p"
          value: Literal[133,134] value=2 raw="2"
        properties[2]: Property[135,140] computed kind="init"
          key: Identifier[136,137] name="n"
          value: Literal[139,140] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
const key = "FOO", p = "__proto__", c = "constructor", n = 12;
class X {
  [key]=1;
  static get [key]() {
    return 2;
  }
  [c]() {}
}
console.log(new X(), { [key]: 1, [p]: 2, [n]: 3 });
```

## prints {"mode":"minify"}: code

```
const key="FOO",p="__proto__",c="constructor",n=12;class X{[key]=1;static get[key](){return 2}[c](){}}console.log(new X,{[key]:1,[p]:2,[n]:3});
```

## prints {"mode":"copy"}: code

```
const key="FOO",p="__proto__",c="constructor",n=12;class X{[key]=1;static get[key](){return 2}[c](){}}console.log(new X,{[key]:1,[p]:2,[n]:3})
```

## prints {"mode":"minify","compress":{},"mangle":false,"toplevel":true}: code

```
class X{FOO=1;static get FOO(){return 2}["constructor"](){}}console.log(new X,{FOO:1,["__proto__"]:2,12:3});
```
