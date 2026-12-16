## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] )[18,19] {[19,20] function[20,28] name[29,30] ([30,31] )[31,32] {[32,33] return[33,39] num[40,41] }[41,42] return[42,48] [[48,49] new[49,52] function[53,61] ([61,62] name[62,63] )[63,64] {[64,65] if[65,67] ([67,68] name[68,69] )[69,70] return[70,76] {[76,77] name[77,78] :[78,79] num[79,80] }[80,81] }[81,82] ([82,83] num[83,84] )[84,85] ,[85,86] new[86,89] name[90,91] ([91,92] name[92,93] ([93,94] )[94,95] )[95,96] ,[96,97] name[97,98] ([98,99] num[99,100] )[100,101] ][101,102] }[102,103] end=103
```

## parses: tree

```
Program[0,103] sourceType="module"
  body: ExportNamedDeclaration[0,103]
    declaration: FunctionDeclaration[7,103]
      id: Identifier[16,17] name="t"
      body: BlockStatement[19,103]
        body[0]: FunctionDeclaration[20,42]
          id: Identifier[29,30] name="u"
          body: BlockStatement[32,42]
            body: ReturnStatement[33,41]
              argument: Literal[40,41] value=2 raw="2"
        body[1]: ReturnStatement[42,102]
          argument: ArrayExpression[48,102]
            elements[0]: NewExpression[49,85]
              callee: FunctionExpression[53,82]
                params: Identifier[62,63] name="x"
                body: BlockStatement[64,82]
                  body: IfStatement[65,81]
                    test: Identifier[68,69] name="x"
                    consequent: ReturnStatement[70,81]
                      argument: ObjectExpression[76,81]
                        properties: Property[77,80] kind="init"
                          key: Identifier[77,78] name="b"
                          value: Literal[79,80] value=9 raw="9"
              arguments: Literal[83,84] value=1 raw="1"
            elements[1]: NewExpression[86,96]
              callee: Identifier[90,91] name="F"
              arguments: CallExpression[92,95]
                callee: Identifier[92,93] name="g"
            elements[2]: CallExpression[97,101]
              callee: Identifier[97,98] name="u"
              arguments: Literal[99,100] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
export function t() {
  function u() {
    return 2;
  }
  return [
    new function (x) {
      if (x) return { b: 9 };
    }(1),
    new F(g()),
    u(3)
  ];
}
```

## prints {"mode":"minify"}: code

```
export function t(){function u(){return 2}return[new function(x){if(x)return{b:9}}(1),new F(g()),u(3)]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"sourceType":"module"}: code

```
export function t(){return[new function(x){if(x)return{b:9}}(1),new F(g()),2]}
```

## prints {"mode":"copy"}: code

```
export function t(){function u(){return 2}return[new function(x){if(x)return{b:9}}(1),new F(g()),u(3)]}
```
