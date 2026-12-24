## tokenizes: tokens

```
name[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] export[11,17] {[18,19] name[20,21] }[22,23] ;[23,24] name[25,28] name[29,30] =[31,32] num[33,34] ;[34,35] export[36,42] {[43,44] name[45,46] }[47,48] ;[48,49] name[50,53] name[54,55] =[56,57] num[58,59] ;[59,60] export[61,67] {[68,69] name[70,71] }[72,73] ;[73,74] export[75,81] function[82,90] name[91,95] ([95,96] )[96,97] {[98,99] name[101,102] ++/--[102,104] ;[104,105] name[107,108] _=[109,111] num[112,113] ;[113,114] name[116,117] _=[118,120] num[121,122] ;[122,123] }[124,125] name[126,133] .[133,134] name[134,137] ([137,138] name[138,139] ,[139,140] name[141,142] ,[142,143] name[144,145] )[145,146] ;[146,147] name[148,152] ([152,153] )[153,154] ;[154,155] name[156,163] .[163,164] name[164,167] ([167,168] name[168,169] ,[169,170] name[171,172] ,[172,173] name[174,175] )[175,176] ;[176,177] end=178
```

## parses: tree

```
Program[0,178] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="let"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="a"
      init: Literal[8,9] value=1 raw="1"
  body[1]: ExportNamedDeclaration[11,24]
    specifiers: ExportSpecifier[20,21]
      local: Identifier[20,21] name="a"
      exported: Identifier[20,21] name="a"
  body[2]: VariableDeclaration[25,35] kind="let"
    declarations: VariableDeclarator[29,34]
      id: Identifier[29,30] name="b"
      init: Literal[33,34] value=2 raw="2"
  body[3]: ExportNamedDeclaration[36,49]
    specifiers: ExportSpecifier[45,46]
      local: Identifier[45,46] name="b"
      exported: Identifier[45,46] name="b"
  body[4]: VariableDeclaration[50,60] kind="let"
    declarations: VariableDeclarator[54,59]
      id: Identifier[54,55] name="c"
      init: Literal[58,59] value=3 raw="3"
  body[5]: ExportNamedDeclaration[61,74]
    specifiers: ExportSpecifier[70,71]
      local: Identifier[70,71] name="c"
      exported: Identifier[70,71] name="c"
  body[6]: ExportNamedDeclaration[75,125]
    declaration: FunctionDeclaration[82,125]
      id: Identifier[91,95] name="bump"
      body: BlockStatement[98,125]
        body[0]: ExpressionStatement[101,105]
          expression: UpdateExpression[101,104] operator="++"
            argument: Identifier[101,102] name="a"
        body[1]: ExpressionStatement[107,114]
          expression: AssignmentExpression[107,113] operator="+="
            left: Identifier[107,108] name="b"
            right: Literal[112,113] value=2 raw="2"
        body[2]: ExpressionStatement[116,123]
          expression: AssignmentExpression[116,122] operator="+="
            left: Identifier[116,117] name="c"
            right: Literal[121,122] value=3 raw="3"
  body[7]: ExpressionStatement[126,147]
    expression: CallExpression[126,146]
      callee: MemberExpression[126,137]
        object: Identifier[126,133] name="console"
        property: Identifier[134,137] name="log"
      arguments[0]: Identifier[138,139] name="a"
      arguments[1]: Identifier[141,142] name="b"
      arguments[2]: Identifier[144,145] name="c"
  body[8]: ExpressionStatement[148,155]
    expression: CallExpression[148,154]
      callee: Identifier[148,152] name="bump"
  body[9]: ExpressionStatement[156,177]
    expression: CallExpression[156,176]
      callee: MemberExpression[156,167]
        object: Identifier[156,163] name="console"
        property: Identifier[164,167] name="log"
      arguments[0]: Identifier[168,169] name="a"
      arguments[1]: Identifier[171,172] name="b"
      arguments[2]: Identifier[174,175] name="c"
```

## prints {"mode":"beautify"}: code

```
let a = 1;
export { a };
let b = 2;
export { b };
let c = 3;
export { c };
export function bump() {
  a++;
  b += 2;
  c += 3;
}
console.log(a, b, c);
bump();
console.log(a, b, c);
```

## prints {"mode":"minify"}: code

```
let a=1;export{a};let b=2;export{b};let c=3;export{c};export function bump(){a++;b+=2;c+=3}console.log(a,b,c);bump();console.log(a,b,c);
```

## prints {"mode":"minify","compress":{},"mangle":false,"sourceType":"module","module":true,"ecma":2015}: code

```
let a=1;export{a,b,c};let b=2,c=3;export function bump(){a++,b+=2,c+=3}console.log(a,b,c),bump(),console.log(a,b,c);
```

## prints {"mode":"copy"}: code

```
let a = 1;
export { a };
let b = 2;
export { b };
let c = 3;
export { c };
export function bump() {
	a++;
	b += 2;
	c += 3;
}
console.log(a, b, c);
bump();
console.log(a, b, c);

```

## prints {"mode":"minify","compress":{},"mangle":false,"sourceType":"module","module":true,"ecma":2015,"map":true}: code

```
let a=1;export{a,b,c};let b=2,c=3;export function bump(){a++,b+=2,c+=3}console.log(a,b,c),bump(),console.log(a,b,c);
```

## prints {"mode":"minify","compress":{},"mangle":false,"sourceType":"module","module":true,"ecma":2015,"map":true}: map

```
1:0 let  <- 1:0
1:4 a= <- 1:4 a
1:6 1; <- 1:8
1:8 export{ <- 2:0
1:15 a, <- 2:9 a
1:17 b, <- 4:9 b
1:19 c}; <- 6:9 c
1:22 let  <- 3:0
1:26 b= <- 3:4 b
1:28 2, <- 3:8
1:30 c= <- 5:4 c
1:32 3; <- 5:8
1:34 export  <- 7:0
1:41 function  <- 7:7
1:50 bump(){ <- 7:16 bump
1:57 a++, <- 8:1 a
1:61 b+= <- 9:1 b
1:64 2, <- 9:6
1:66 c+= <- 10:1 c
1:69 3} <- 10:6
1:71 console.log( <- 12:0 console
1:83 a, <- 12:12 a
1:85 b, <- 12:15 b
1:87 c), <- 12:18 c
1:90 bump(), <- 13:0 bump
1:97 console.log( <- 14:0 console
1:109 a, <- 14:12 a
1:111 b, <- 14:15 b
1:113 c); <- 14:18 c
```
