## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] if[16,18] ([18,19] name[19,20] )[20,21] return[21,27] name[28,29] ;[29,30] return[30,36] name[37,38] &&[38,40] name[40,41] .[41,42] name[42,48] }[48,49] function[49,57] name[58,59] ([59,60] name[60,61] ,[61,62] name[62,63] )[63,64] {[64,65] if[65,67] ([67,68] comment[68,76|70,74|68,70]/* name[76,77] )[77,78] return[78,84] name[85,86] ;[86,87] return[87,93] name[94,95] }[95,96] end=96
```

## parses: tree

```
Program[0,96] sourceType="module"
  body[0]: FunctionDeclaration[0,49]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="v"
    params[1]: Identifier[13,14] name="o"
    body: BlockStatement[15,49]
      body[0]: IfStatement[16,30]
        test: Identifier[19,20] name="v"
        consequent: ReturnStatement[21,30]
          argument: Identifier[28,29] name="v"
      body[1]: ReturnStatement[30,48]
        argument: LogicalExpression[37,48] operator="&&"
          left: Identifier[37,38] name="o"
          right: MemberExpression[40,48]
            object: Identifier[40,41] name="o"
            property: Identifier[42,48] name="length"
  body[1]: FunctionDeclaration[49,96]
    id: Identifier[58,59] name="g"
    params[0]: Identifier[60,61] name="v"
    params[1]: Identifier[62,63] name="o"
    body: BlockStatement[64,96]
      body[0]: IfStatement[65,87]
        test: Identifier[76,77] name="v"
        consequent: ReturnStatement[78,87]
          argument: Identifier[85,86] name="v"
      body[1]: ReturnStatement[87,95]
        argument: Identifier[94,95] name="o"
```

## prints {"mode":"beautify"}: code

```
function f(v, o) {
  if (v) return v;
  return o && o.length;
}
function g(v, o) {
  if (v) return v;
  return o;
}
```

## prints {"mode":"minify"}: code

```
function f(v,o){if(v)return v;return o&&o.length}function g(v,o){if(v)return v;return o}
```

## prints {"mode":"copy"}: code

```
function f(v,o){if(v)return v;return o&&o.length}function g(v,o){if(/*! c */v)return v;return o}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(v,o){return v||o&&o.length}function g(v,o){/*! c */return v?v:o}
```
