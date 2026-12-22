## tokenizes: tokens

```
name[0,5] .[5,6] name[6,15] .[15,16] name[16,19] =[20,21] num[22,23] ;[23,24] name[25,32] .[32,33] name[33,36] ([36,37] [[37,38] num[38,39] ,[39,40] num[41,42] ][42,43] [[43,44] name[44,47] ][47,48] )[48,49] ;[49,50] delete[51,57] name[58,63] .[63,64] name[64,73] .[73,74] name[74,77] ;[77,78] name[79,85] .[85,86] name[86,95] .[95,96] name[96,99] =[100,101] num[102,103] ;[103,104] name[105,112] .[112,113] name[113,116] ([116,117] [[117,118] num[118,119] ,[119,120] num[121,122] ][122,123] [[123,124] num[124,125] /[126,127] num[128,129] ][129,130] )[130,131] ;[131,132] delete[133,139] name[140,146] .[146,147] name[147,156] .[156,157] name[157,160] ;[160,161] function[162,170] name[171,177] ([177,178] name[178,181] ,[181,182] name[183,191] )[191,192] {[193,194] return[196,202] [[203,204] [[204,205] num[205,206] ,[206,207] num[208,209] ][209,210] [[210,211] name[211,214] ][214,215] ,[215,216] [[217,218] num[218,219] ,[219,220] num[221,222] ][222,223] [[223,224] name[224,232] ][232,233] ][233,234] ;[234,235] }[236,237] name[238,245] .[245,246] name[246,249] ([249,250] name[250,256] ([256,257] num[257,258] ,[258,259] num[260,261] )[261,262] )[262,263] ;[263,264] name[265,272] .[272,273] name[273,276] ([276,277] [[277,278] num[278,279] ,[279,280] comment[281,294|283,292|281,283]/* num[295,296] ][296,297] [[297,298] comment[298,307|300,305|298,300]/* name[308,311] ][311,312] )[312,313] ;[313,314] end=315
```

## parses: tree

```
Program[0,315] sourceType="module"
  body[0]: ExpressionStatement[0,24]
    expression: AssignmentExpression[0,23] operator="="
      left: MemberExpression[0,19]
        object: MemberExpression[0,15]
          object: Identifier[0,5] name="Array"
          property: Identifier[6,15] name="prototype"
        property: Identifier[16,19] name="NaN"
      right: Literal[22,23] value=7 raw="7"
  body[1]: ExpressionStatement[25,50]
    expression: CallExpression[25,49]
      callee: MemberExpression[25,36]
        object: Identifier[25,32] name="console"
        property: Identifier[33,36] name="log"
      arguments: MemberExpression[37,48] computed
        object: ArrayExpression[37,43]
          elements[0]: Literal[38,39] value=1 raw="1"
          elements[1]: Literal[41,42] value=2 raw="2"
        property: Identifier[44,47] name="NaN"
  body[2]: ExpressionStatement[51,78]
    expression: UnaryExpression[51,77] prefix operator="delete"
      argument: MemberExpression[58,77]
        object: MemberExpression[58,73]
          object: Identifier[58,63] name="Array"
          property: Identifier[64,73] name="prototype"
        property: Identifier[74,77] name="NaN"
  body[3]: ExpressionStatement[79,104]
    expression: AssignmentExpression[79,103] operator="="
      left: MemberExpression[79,99]
        object: MemberExpression[79,95]
          object: Identifier[79,85] name="Object"
          property: Identifier[86,95] name="prototype"
        property: Identifier[96,99] name="NaN"
      right: Literal[102,103] value=8 raw="8"
  body[4]: ExpressionStatement[105,132]
    expression: CallExpression[105,131]
      callee: MemberExpression[105,116]
        object: Identifier[105,112] name="console"
        property: Identifier[113,116] name="log"
      arguments: MemberExpression[117,130] computed
        object: ArrayExpression[117,123]
          elements[0]: Literal[118,119] value=1 raw="1"
          elements[1]: Literal[121,122] value=2 raw="2"
        property: BinaryExpression[124,129] operator="/"
          left: Literal[124,125] value=0 raw="0"
          right: Literal[128,129] value=0 raw="0"
  body[5]: ExpressionStatement[133,161]
    expression: UnaryExpression[133,160] prefix operator="delete"
      argument: MemberExpression[140,160]
        object: MemberExpression[140,156]
          object: Identifier[140,146] name="Object"
          property: Identifier[147,156] name="prototype"
        property: Identifier[157,160] name="NaN"
  body[6]: FunctionDeclaration[162,237]
    id: Identifier[171,177] name="shadow"
    params[0]: Identifier[178,181] name="NaN"
    params[1]: Identifier[183,191] name="Infinity"
    body: BlockStatement[193,237]
      body: ReturnStatement[196,235]
        argument: ArrayExpression[203,234]
          elements[0]: MemberExpression[204,215] computed
            object: ArrayExpression[204,210]
              elements[0]: Literal[205,206] value=1 raw="1"
              elements[1]: Literal[208,209] value=2 raw="2"
            property: Identifier[211,214] name="NaN"
          elements[1]: MemberExpression[217,233] computed
            object: ArrayExpression[217,223]
              elements[0]: Literal[218,219] value=1 raw="1"
              elements[1]: Literal[221,222] value=2 raw="2"
            property: Identifier[224,232] name="Infinity"
  body[7]: ExpressionStatement[238,264]
    expression: CallExpression[238,263]
      callee: MemberExpression[238,249]
        object: Identifier[238,245] name="console"
        property: Identifier[246,249] name="log"
      arguments: CallExpression[250,262]
        callee: Identifier[250,256] name="shadow"
        arguments[0]: Literal[257,258] value=0 raw="0"
        arguments[1]: Literal[260,261] value=1 raw="1"
  body[8]: ExpressionStatement[265,314]
    expression: CallExpression[265,313]
      callee: MemberExpression[265,276]
        object: Identifier[265,272] name="console"
        property: Identifier[273,276] name="log"
      arguments: MemberExpression[277,312] computed
        object: ArrayExpression[277,297]
          elements[0]: Literal[278,279] value=1 raw="1"
          elements[1]: Literal[295,296] value=2 raw="2"
        property: Identifier[308,311] name="NaN"
```

## prints {"mode":"beautify"}: code

```
Array.prototype.NaN = 7;
console.log([1, 2][NaN]);
delete Array.prototype.NaN;
Object.prototype.NaN = 8;
console.log([1, 2][0 / 0]);
delete Object.prototype.NaN;
function shadow(NaN, Infinity) {
  return [[1, 2][NaN], [1, 2][Infinity]];
}
console.log(shadow(0, 1));
console.log([1, 2][NaN]);
```

## prints {"mode":"minify"}: code

```
Array.prototype.NaN=7;console.log([1,2][NaN]);delete Array.prototype.NaN;Object.prototype.NaN=8;console.log([1,2][0/0]);delete Object.prototype.NaN;function shadow(NaN,Infinity){return[[1,2][NaN],[1,2][Infinity]]}console.log(shadow(0,1));console.log([1,2][NaN]);
```

## prints {"mode":"minify","sourceType":"script","module":false,"mangle":false,"compress":{},"format":{"comments":"all"}}: code

```
Array.prototype.NaN=7,console.log([1,2][NaN]),delete Array.prototype.NaN,Object.prototype.NaN=8,console.log([1,2][0/0]),delete Object.prototype.NaN;function shadow(NaN,Infinity){return[[1,2][NaN],[1,2][Infinity]]}console.log(shadow(0,1)),console.log([1,/* element */2][/* key */NaN]);
```

## prints {"mode":"minify","sourceType":"script","module":false,"mangle":false,"compress":{"defaults":false},"format":{"comments":"all"}}: code

```
Array.prototype.NaN=7;console.log([1,2][NaN]);delete Array.prototype.NaN;Object.prototype.NaN=8;console.log([1,2][0/0]);delete Object.prototype.NaN;function shadow(NaN,Infinity){return[[1,2][NaN],[1,2][Infinity]]}console.log(shadow(0,1));console.log([1,/* element */2][/* key */NaN]);
```

## prints {"mode":"minify","sourceType":"module","module":false,"mangle":false,"compress":{},"format":{"comments":"all"}}: code

```
Array.prototype.NaN=7,console.log([1,2][NaN]),delete Array.prototype.NaN,Object.prototype.NaN=8,console.log([1,2][0/0]),delete Object.prototype.NaN,console.log([1,2]),console.log([1,/* element */2][/* key */NaN]);
```

## prints {"mode":"minify","sourceType":"module","module":false,"mangle":false,"compress":{"defaults":false},"format":{"comments":"all"}}: code

```
Array.prototype.NaN=7;console.log([1,2][NaN]);delete Array.prototype.NaN;Object.prototype.NaN=8;console.log([1,2][0/0]);delete Object.prototype.NaN;console.log([1,2]);console.log([1,/* element */2][/* key */NaN]);
```

## prints {"mode":"minify","sourceType":"module","module":false,"mangle":false,"compress":false,"format":{"comments":"all"}}: code

```
Array.prototype.NaN=7;console.log([1,2][NaN]);delete Array.prototype.NaN;Object.prototype.NaN=8;console.log([1,2][0/0]);delete Object.prototype.NaN;function shadow(NaN,Infinity){return[[1,2][NaN],[1,2][Infinity]]}console.log(shadow(0,1));console.log([1,/* element */2][/* key */NaN]);
```

## prints {"mode":"copy"}: code

```
Array.prototype.NaN = 7;
console.log([1, 2][NaN]);
delete Array.prototype.NaN;
Object.prototype.NaN = 8;
console.log([1, 2][0 / 0]);
delete Object.prototype.NaN;
function shadow(NaN, Infinity) {
	return [[1, 2][NaN], [1, 2][Infinity]];
}
console.log(shadow(0, 1));
console.log([1, /* element */ 2][/* key */ NaN]);

```
