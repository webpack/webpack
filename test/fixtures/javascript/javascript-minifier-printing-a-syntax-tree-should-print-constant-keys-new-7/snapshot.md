## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] )[18,19] {[19,20] name[20,26] .[26,27] name[27,31] =[31,32] ([32,33] )[33,34] =>[34,36] [[36,37] string[37,40|38,39]="k" ][40,41] ;[41,42] [[42,43] name[43,49] .[49,50] name[50,56] ][56,57] =[57,58] [[58,59] ([59,60] )[60,61] =>[61,63] num[63,64] ][64,65] ;[65,66] return[66,72] [[72,73] name[73,79] .[79,80] name[80,84] ([84,85] [[85,86] num[86,87] ][87,88] )[88,89] ,[89,90] name[90,96] .[96,97] name[97,103] ([103,104] string[104,107|105,106]="a" )[107,108] ,[108,109] name[109,115] .[115,116] name[116,123] ([123,124] string[124,127|125,126]="a" )[127,128] ][128,129] }[129,130] end=130
```

## parses: tree

```
Program[0,130] sourceType="module"
  body: ExportNamedDeclaration[0,130]
    declaration: FunctionDeclaration[7,130]
      id: Identifier[16,17] name="r"
      body: BlockStatement[19,130]
        body[0]: ExpressionStatement[20,42]
          expression: AssignmentExpression[20,41] operator="="
            left: MemberExpression[20,31]
              object: Identifier[20,26] name="Object"
              property: Identifier[27,31] name="keys"
            right: ArrowFunctionExpression[32,41] expression
              body: ArrayExpression[36,41]
                elements: Literal[37,40] value="k" raw="\"k\""
        body[1]: ExpressionStatement[42,66]
          expression: AssignmentExpression[42,65] operator="="
            left: ArrayPattern[42,57]
              elements: MemberExpression[43,56]
                object: Identifier[43,49] name="Object"
                property: Identifier[50,56] name="values"
            right: ArrayExpression[58,65]
              elements: ArrowFunctionExpression[59,64] expression
                body: Literal[63,64] value=1 raw="1"
        body[2]: ReturnStatement[66,129]
          argument: ArrayExpression[72,129]
            elements[0]: CallExpression[73,89]
              callee: MemberExpression[73,84]
                object: Identifier[73,79] name="Object"
                property: Identifier[80,84] name="keys"
              arguments: ArrayExpression[85,88]
                elements: Literal[86,87] value=1 raw="1"
            elements[1]: CallExpression[90,108]
              callee: MemberExpression[90,103]
                object: Identifier[90,96] name="Object"
                property: Identifier[97,103] name="values"
              arguments: Literal[104,107] value="a" raw="\"a\""
            elements[2]: CallExpression[109,128]
              callee: MemberExpression[109,123]
                object: Identifier[109,115] name="Object"
                property: Identifier[116,123] name="entries"
              arguments: Literal[124,127] value="a" raw="\"a\""
```

## prints {"mode":"beautify"}: code

```
export function r() {
  Object.keys = () => ["k"];
  [Object.values] = [() => 1];
  return [Object.keys([1]), Object.values("a"), Object.entries("a")];
}
```

## prints {"mode":"minify"}: code

```
export function r(){Object.keys=()=>["k"];[Object.values]=[()=>1];return[Object.keys([1]),Object.values("a"),Object.entries("a")]}
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
export function r(){return Object.keys=()=>["k"],[Object.values]=[()=>1],[Object.keys([1]),Object.values("a"),[["0","a"]]]}
```

## prints {"mode":"copy"}: code

```
export function r(){Object.keys=()=>["k"];[Object.values]=[()=>1];return[Object.keys([1]),Object.values("a"),Object.entries("a")]}
```
