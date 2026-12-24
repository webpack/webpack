## tokenizes: tokens

```
comment[0,70|2,70|0,2]// import[71,77] name[78,82] name[83,87] string[88,101|89,100]="./data.json" with[102,106] {[107,108] string[109,112|110,111]="0" :[112,113] string[114,117|115,116]="a" ,[117,118] name[119,123] :[123,124] string[125,131|126,130]="json" }[132,133] ;[133,134] export[135,141] *[142,143] name[144,148] string[149,163|150,162]="./other.json" with[164,168] {[169,170] string[171,174|172,173]="1" :[174,175] string[176,179|177,178]="b" ,[179,180] string[181,187|182,186]="type" :[187,188] string[189,195|190,194]="json" }[196,197] ;[197,198] name[199,206] .[206,207] name[207,210] ([210,211] name[211,215] ,[215,216] {[217,218] string[219,222|220,221]="0" :[222,223] num[224,225] ,[225,226] string[227,233|228,232]="type" :[233,234] num[235,236] }[237,238] )[238,239] ;[239,240] end=241
```

## parses: tree

```
Program[0,241] sourceType="module"
  body[0]: ImportDeclaration[71,134]
    specifiers: ImportDefaultSpecifier[78,82]
      local: Identifier[78,82] name="data"
    source: Literal[88,101] value="./data.json" raw="\"./data.json\""
    attributes[0]: ImportAttribute[109,117]
      key: Literal[109,112] value="0" raw="\"0\""
      value: Literal[114,117] value="a" raw="\"a\""
    attributes[1]: ImportAttribute[119,131]
      key: Identifier[119,123] name="type"
      value: Literal[125,131] value="json" raw="\"json\""
  body[1]: ExportAllDeclaration[135,198]
    source: Literal[149,163] value="./other.json" raw="\"./other.json\""
    attributes[0]: ImportAttribute[171,179]
      key: Literal[171,174] value="1" raw="\"1\""
      value: Literal[176,179] value="b" raw="\"b\""
    attributes[1]: ImportAttribute[181,195]
      key: Literal[181,187] value="type" raw="\"type\""
      value: Literal[189,195] value="json" raw="\"json\""
  body[2]: ExpressionStatement[199,240]
    expression: CallExpression[199,239]
      callee: MemberExpression[199,210]
        object: Identifier[199,206] name="console"
        property: Identifier[207,210] name="log"
      arguments[0]: Identifier[211,215] name="data"
      arguments[1]: ObjectExpression[217,238]
        properties[0]: Property[219,225] kind="init"
          key: Literal[219,222] value="0" raw="\"0\""
          value: Literal[224,225] value=1 raw="1"
        properties[1]: Property[227,236] kind="init"
          key: Literal[227,233] value="type" raw="\"type\""
          value: Literal[235,236] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
import data from "./data.json"with{ "0": "a", type: "json" };
export * from "./other.json"with{
  "1": "b",
  type: "json"
};
console.log(data, { 0: 1, type: 2 });
```

## prints {"mode":"minify"}: code

```
import data from"./data.json"with{"0":"a",type:"json"};export*from"./other.json"with{"1":"b",type:"json"};console.log(data,{0:1,type:2});
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":{}}: code

```
import o from"./data.json"with{"0":"a",type:"json"};export*from"./other.json"with{"1":"b",type:"json"};console.log(o,{0:1,type:2});
```

## prints {"mode":"copy"}: code

```
// The key of an import attribute is a name or string, never a number.
import data from "./data.json" with { "0": "a", type: "json" };
export * from "./other.json" with { "1": "b", "type": "json" };
console.log(data, { "0": 1, "type": 2 });

```
