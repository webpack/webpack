## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] ==/!=/===/!==[6,9] num[10,11] ||[12,14] name[15,16] ==/!=/===/!==[17,20] null[21,25] ||[26,28] name[29,30] ==/!=/===/!==[31,34] void[35,39] num[40,41] ;[41,42] name[43,44] =[45,46] name[47,48] ==/!=/===/!==[49,52] num[53,54] &&[55,57] name[58,59] ==/!=/===/!==[60,63] null[64,68] &&[69,71] name[72,73] ==/!=/===/!==[74,77] name[78,87] ;[87,88] name[89,90] =[91,92] ([93,94] name[94,95] =[96,97] name[98,99] ([99,100] )[100,101] )[101,102] ==/!=/===/!==[103,106] null[107,111] ||[112,114] name[115,116] ==/!=/===/!==[117,120] name[121,130] ;[130,131] name[132,133] =[134,135] ([136,137] name[137,138] =[139,140] name[141,142] ([142,143] )[143,144] )[144,145] ==/!=/===/!==[146,149] void[150,154] num[155,156] &&[157,159] name[160,161] ==/!=/===/!==[162,165] null[166,170] &&[171,173] name[174,175] ==/!=/===/!==[176,179] num[180,181] ;[181,182] name[183,184] =[185,186] name[187,188] ==/!=/===/!==[189,192] num[193,194] ||[195,197] ([198,199] name[199,200] =[201,202] name[203,204] ([204,205] )[205,206] )[206,207] ==/!=/===/!==[208,211] null[212,216] ||[217,219] name[220,221] ==/!=/===/!==[222,225] void[226,230] num[231,232] ;[232,233] name[234,235] =[236,237] name[238,239] ==/!=/===/!==[240,243] null[244,248] ||[249,251] ([252,253] name[253,254] =[255,256] name[257,258] ([258,259] )[259,260] )[260,261] ==/!=/===/!==[262,265] void[266,270] num[271,272] ;[272,273] name[274,275] =[276,277] ([278,279] name[279,280] =[281,282] name[283,284] ([284,285] )[285,286] )[286,287] ==/!=/===/!==[288,291] null[292,296] ||[297,299] name[300,301] ==/!=/===/!==[302,305] null[306,310] ;[310,311] name[312,313] =[314,315] !/~[316,317] ([317,318] name[318,319] ==/!=/===/!==[320,323] num[324,325] ||[326,328] name[329,330] ==/!=/===/!==[331,334] null[335,339] ||[340,342] name[343,344] ==/!=/===/!==[345,348] void[349,353] num[354,355] )[355,356] ;[356,357] end=358
```

## parses: tree

```
Program[0,358] sourceType="module"
  body[0]: ExpressionStatement[0,42]
    expression: AssignmentExpression[0,41] operator="="
      left: Identifier[0,1] name="v"
      right: LogicalExpression[4,41] operator="||"
        left: LogicalExpression[4,25] operator="||"
          left: BinaryExpression[4,11] operator="==="
            left: Identifier[4,5] name="a"
            right: Literal[10,11] value=1 raw="1"
          right: BinaryExpression[15,25] operator="==="
            left: Identifier[15,16] name="a"
            right: Literal[21,25] raw="null"
        right: BinaryExpression[29,41] operator="==="
          left: Identifier[29,30] name="a"
          right: UnaryExpression[35,41] prefix operator="void"
            argument: Literal[40,41] value=0 raw="0"
  body[1]: ExpressionStatement[43,88]
    expression: AssignmentExpression[43,87] operator="="
      left: Identifier[43,44] name="v"
      right: LogicalExpression[47,87] operator="&&"
        left: LogicalExpression[47,68] operator="&&"
          left: BinaryExpression[47,54] operator="!=="
            left: Identifier[47,48] name="a"
            right: Literal[53,54] value=1 raw="1"
          right: BinaryExpression[58,68] operator="!=="
            left: Identifier[58,59] name="a"
            right: Literal[64,68] raw="null"
        right: BinaryExpression[72,87] operator="!=="
          left: Identifier[72,73] name="a"
          right: Identifier[78,87] name="undefined"
  body[2]: ExpressionStatement[89,131]
    expression: AssignmentExpression[89,130] operator="="
      left: Identifier[89,90] name="v"
      right: LogicalExpression[93,130] operator="||"
        left: BinaryExpression[93,111] operator="==="
          left: AssignmentExpression[94,101] operator="="
            left: Identifier[94,95] name="b"
            right: CallExpression[98,101]
              callee: Identifier[98,99] name="f"
          right: Literal[107,111] raw="null"
        right: BinaryExpression[115,130] operator="==="
          left: Identifier[115,116] name="b"
          right: Identifier[121,130] name="undefined"
  body[3]: ExpressionStatement[132,182]
    expression: AssignmentExpression[132,181] operator="="
      left: Identifier[132,133] name="v"
      right: LogicalExpression[136,181] operator="&&"
        left: LogicalExpression[136,170] operator="&&"
          left: BinaryExpression[136,156] operator="!=="
            left: AssignmentExpression[137,144] operator="="
              left: Identifier[137,138] name="b"
              right: CallExpression[141,144]
                callee: Identifier[141,142] name="f"
            right: UnaryExpression[150,156] prefix operator="void"
              argument: Literal[155,156] value=0 raw="0"
          right: BinaryExpression[160,170] operator="!=="
            left: Identifier[160,161] name="b"
            right: Literal[166,170] raw="null"
        right: BinaryExpression[174,181] operator="!=="
          left: Identifier[174,175] name="b"
          right: Literal[180,181] value=1 raw="1"
  body[4]: ExpressionStatement[183,233]
    expression: AssignmentExpression[183,232] operator="="
      left: Identifier[183,184] name="v"
      right: LogicalExpression[187,232] operator="||"
        left: LogicalExpression[187,216] operator="||"
          left: BinaryExpression[187,194] operator="==="
            left: Identifier[187,188] name="c"
            right: Literal[193,194] value=1 raw="1"
          right: BinaryExpression[198,216] operator="==="
            left: AssignmentExpression[199,206] operator="="
              left: Identifier[199,200] name="b"
              right: CallExpression[203,206]
                callee: Identifier[203,204] name="f"
            right: Literal[212,216] raw="null"
        right: BinaryExpression[220,232] operator="==="
          left: Identifier[220,221] name="b"
          right: UnaryExpression[226,232] prefix operator="void"
            argument: Literal[231,232] value=0 raw="0"
  body[5]: ExpressionStatement[234,273]
    expression: AssignmentExpression[234,272] operator="="
      left: Identifier[234,235] name="v"
      right: LogicalExpression[238,272] operator="||"
        left: BinaryExpression[238,248] operator="==="
          left: Identifier[238,239] name="b"
          right: Literal[244,248] raw="null"
        right: BinaryExpression[252,272] operator="==="
          left: AssignmentExpression[253,260] operator="="
            left: Identifier[253,254] name="b"
            right: CallExpression[257,260]
              callee: Identifier[257,258] name="f"
          right: UnaryExpression[266,272] prefix operator="void"
            argument: Literal[271,272] value=0 raw="0"
  body[6]: ExpressionStatement[274,311]
    expression: AssignmentExpression[274,310] operator="="
      left: Identifier[274,275] name="v"
      right: LogicalExpression[278,310] operator="||"
        left: BinaryExpression[278,296] operator="==="
          left: AssignmentExpression[279,286] operator="="
            left: Identifier[279,280] name="b"
            right: CallExpression[283,286]
              callee: Identifier[283,284] name="f"
          right: Literal[292,296] raw="null"
        right: BinaryExpression[300,310] operator="==="
          left: Identifier[300,301] name="b"
          right: Literal[306,310] raw="null"
  body[7]: ExpressionStatement[312,357]
    expression: AssignmentExpression[312,356] operator="="
      left: Identifier[312,313] name="v"
      right: UnaryExpression[316,356] prefix operator="!"
        argument: LogicalExpression[318,355] operator="||"
          left: LogicalExpression[318,339] operator="||"
            left: BinaryExpression[318,325] operator="==="
              left: Identifier[318,319] name="a"
              right: Literal[324,325] value=1 raw="1"
            right: BinaryExpression[329,339] operator="==="
              left: Identifier[329,330] name="a"
              right: Literal[335,339] raw="null"
          right: BinaryExpression[343,355] operator="==="
            left: Identifier[343,344] name="a"
            right: UnaryExpression[349,355] prefix operator="void"
              argument: Literal[354,355] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
v = a === 1 || a === null || a === void 0;
v = a !== 1 && a !== null && a !== undefined;
v = (b = f()) === null || b === undefined;
v = (b = f()) !== void 0 && b !== null && b !== 1;
v = c === 1 || (b = f()) === null || b === void 0;
v = b === null || (b = f()) === void 0;
v = (b = f()) === null || b === null;
v = !(a === 1 || a === null || a === void 0);
```

## prints {"mode":"minify"}: code

```
v=a===1||a===null||a===void 0;v=a!==1&&a!==null&&a!==undefined;v=(b=f())===null||b===undefined;v=(b=f())!==void 0&&b!==null&&b!==1;v=c===1||(b=f())===null||b===void 0;v=b===null||(b=f())===void 0;v=(b=f())===null||b===null;v=!(a===1||a===null||a===void 0);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
v=a===1||a==null,v=a!==1&&a!=null,v=(b=f())==null,v=(b=f())!=null&&b!==1,v=c===1||(b=f())==null,v=b===null||(b=f())===void 0,v=(b=f())===null||b===null,v=a!==1&&a!==null&&a!==void 0;
```

## prints {"mode":"copy"}: code

```
v = a === 1 || a === null || a === void 0;
v = a !== 1 && a !== null && a !== undefined;
v = (b = f()) === null || b === undefined;
v = (b = f()) !== void 0 && b !== null && b !== 1;
v = c === 1 || (b = f()) === null || b === void 0;
v = b === null || (b = f()) === void 0;
v = (b = f()) === null || b === null;
v = !(a === 1 || a === null || a === void 0);

```
