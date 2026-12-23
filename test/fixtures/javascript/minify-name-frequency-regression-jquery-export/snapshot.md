## tokenizes: tokens

```
export[0,6] const[7,12] name[13,16] =[17,18] {[19,20] name[25,32] :[32,33] function[34,42] ([43,44] name[44,48] ,[48,49] name[50,53] ,[53,54] name[55,56] )[56,57] {[58,59] var[68,71] name[72,75] ;[75,76] if[86,88] ([89,90] name[90,93] )[93,94] {[95,96] if[109,111] ([112,113] name[113,125] )[125,126] {[127,128] return[145,151] name[152,164] .[164,165] name[165,169] ([169,170] name[170,173] ,[173,174] name[175,179] ,[179,180] name[181,182] )[182,183] ;[183,184] }[197,198] name[212,215] =[216,217] name[218,221] .[221,222] name[222,228] ;[228,229] name[242,243] =[244,245] name[246,247] ?[248,249] ([250,251] name[251,252] </>/<=/>=[253,254] num[255,256] ?[257,258] name[259,263] .[263,264] name[264,267] ([267,268] num[268,269] ,[269,270] name[271,274] +/-[275,276] name[277,278] )[278,279] :[280,281] name[282,283] )[283,284] :[285,286] num[287,288] ;[288,289] for[303,306] ([307,308] ;[308,309] name[310,311] </>/<=/>=[312,313] name[314,317] ;[317,318] name[319,320] ++/--[320,322] )[322,323] {[324,325] comment[342,376|344,376|342,344]// if[393,395] ([396,397] name[397,398] in[399,401] name[402,405] &&[406,408] name[409,412] [[412,413] name[413,414] ][414,415] ==/!=/===/!==[416,419] name[420,424] )[424,425] {[426,427] return[448,454] name[455,456] ;[456,457] }[474,475] }[488,489] }[498,499] return[509,515] +/-[516,517] num[517,518] ;[518,519] }[524,525] ,[525,526] }[527,528] ;[528,529] end=530
```

## parses: tree

```
Program[0,530] sourceType="module"
  body: ExportNamedDeclaration[0,529]
    declaration: VariableDeclaration[7,529] kind="const"
      declarations: VariableDeclarator[13,528]
        id: Identifier[13,16] name="obj"
        init: ObjectExpression[19,528]
          properties: Property[25,525] kind="init"
            key: Identifier[25,32] name="inArray"
            value: FunctionExpression[34,525]
              params[0]: Identifier[44,48] name="elem"
              params[1]: Identifier[50,53] name="arr"
              params[2]: Identifier[55,56] name="i"
              body: BlockStatement[58,525]
                body[0]: VariableDeclaration[68,76] kind="var"
                  declarations: VariableDeclarator[72,75]
                    id: Identifier[72,75] name="len"
                body[1]: IfStatement[86,499]
                  test: Identifier[90,93] name="arr"
                  consequent: BlockStatement[95,499]
                    body[0]: IfStatement[109,198]
                      test: Identifier[113,125] name="core_indexOf"
                      consequent: BlockStatement[127,198]
                        body: ReturnStatement[145,184]
                          argument: CallExpression[152,183]
                            callee: MemberExpression[152,169]
                              object: Identifier[152,164] name="core_indexOf"
                              property: Identifier[165,169] name="call"
                            arguments[0]: Identifier[170,173] name="arr"
                            arguments[1]: Identifier[175,179] name="elem"
                            arguments[2]: Identifier[181,182] name="i"
                    body[1]: ExpressionStatement[212,229]
                      expression: AssignmentExpression[212,228] operator="="
                        left: Identifier[212,215] name="len"
                        right: MemberExpression[218,228]
                          object: Identifier[218,221] name="arr"
                          property: Identifier[222,228] name="length"
                    body[2]: ExpressionStatement[242,289]
                      expression: AssignmentExpression[242,288] operator="="
                        left: Identifier[242,243] name="i"
                        right: ConditionalExpression[246,288]
                          test: Identifier[246,247] name="i"
                          consequent: ConditionalExpression[251,283]
                            test: BinaryExpression[251,256] operator="<"
                              left: Identifier[251,252] name="i"
                              right: Literal[255,256] value=0 raw="0"
                            consequent: CallExpression[259,279]
                              callee: MemberExpression[259,267]
                                object: Identifier[259,263] name="Math"
                                property: Identifier[264,267] name="max"
                              arguments[0]: Literal[268,269] value=0 raw="0"
                              arguments[1]: BinaryExpression[271,278] operator="+"
                                left: Identifier[271,274] name="len"
                                right: Identifier[277,278] name="i"
                            alternate: Identifier[282,283] name="i"
                          alternate: Literal[287,288] value=0 raw="0"
                    body[3]: ForStatement[303,489]
                      test: BinaryExpression[310,317] operator="<"
                        left: Identifier[310,311] name="i"
                        right: Identifier[314,317] name="len"
                      update: UpdateExpression[319,322] operator="++"
                        argument: Identifier[319,320] name="i"
                      body: BlockStatement[324,489]
                        body: IfStatement[393,475]
                          test: LogicalExpression[397,424] operator="&&"
                            left: BinaryExpression[397,405] operator="in"
                              left: Identifier[397,398] name="i"
                              right: Identifier[402,405] name="arr"
                            right: BinaryExpression[409,424] operator="==="
                              left: MemberExpression[409,415] computed
                                object: Identifier[409,412] name="arr"
                                property: Identifier[413,414] name="i"
                              right: Identifier[420,424] name="elem"
                          consequent: BlockStatement[426,475]
                            body: ReturnStatement[448,457]
                              argument: Identifier[455,456] name="i"
                body[2]: ReturnStatement[509,519]
                  argument: UnaryExpression[516,518] prefix operator="-"
                    argument: Literal[517,518] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
export const obj = {
  inArray: function (elem, arr, i) {
    var len;

    if (arr) {
      if (core_indexOf) {
        return core_indexOf.call(arr, elem, i);
      }

      len = arr.length;
      i = i ? i < 0 ? Math.max(0, len + i) : i : 0;

      for (;i < len; i++) {
        if (i in arr && arr[i] === elem) {
          return i;
        }
      }
    }

    return -1;
  },
};
```

## prints {"mode":"minify"}: code

```
export const obj={inArray:function(elem,arr,i){var len;if(arr){if(core_indexOf){return core_indexOf.call(arr,elem,i)}len=arr.length;i=i?i<0?Math.max(0,len+i):i:0;for(;i<len;i++){if(i in arr&&arr[i]===elem){return i}}}return-1}};
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":true,"ecma":2020,"mode":"minify"}: code

```
export const obj={inArray:function(r,n,e){var i;if(n){if(core_indexOf)return core_indexOf.call(n,r,e);for(i=n.length,e=e?e<0?Math.max(0,i+e):e:0;e<i;e++)if(e in n&&n[e]===r)return e}return-1}};
```

## prints {"mode":"copy"}: code

```
export const obj = {
    inArray: function (elem, arr, i) {
        var len;

        if (arr) {
            if (core_indexOf) {
                return core_indexOf.call(arr, elem, i);
            }

            len = arr.length;
            i = i ? (i < 0 ? Math.max(0, len + i) : i) : 0;

            for (; i < len; i++) {
                // Skip accessing in sparse arrays
                if (i in arr && arr[i] === elem) {
                    return i;
                }
            }
        }

        return -1;
    },
};

```
