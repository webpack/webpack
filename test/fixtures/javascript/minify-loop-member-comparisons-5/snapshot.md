## tokenizes: tokens

```
export[0,6] function[7,15] name[16,18] ([18,19] name[19,20] )[20,21] {[22,23] name[28,29] :[29,30] for[31,34] ([35,36] ;[36,37] ;[37,38] )[38,39] {[40,41] for[50,53] ([54,55] ;[55,56] null[57,61] ==/!=/===/!==[62,65] name[66,67] .[67,68] name[68,75] ;[75,76] )[77,78] {[79,80] if[93,95] ([96,97] null[97,101] ==/!=/===/!==[102,105] name[106,107] .[107,108] return[108,114] ||[115,117] name[118,120] ([120,121] name[121,122] .[122,123] return[123,129] )[129,130] )[130,131] return[132,138] null[139,143] ;[143,144] name[157,158] =[159,160] name[161,162] .[162,163] return[163,169] ;[169,170] }[179,180] for[189,192] ([193,194] name[207,208] .[208,209] name[209,216] .[216,217] return[217,223] =[224,225] name[226,227] .[227,228] return[228,234] ,[234,235] name[236,237] =[238,239] name[240,241] .[241,242] name[242,249] ;[249,250] num[263,264] ==/!=/===/!==[265,268] name[269,270] .[270,271] name[271,274] &&[275,277] num[278,279] ==/!=/===/!==[280,283] name[284,285] .[285,286] name[286,289] &&[290,292] num[293,295] ==/!=/===/!==[296,299] name[300,301] .[301,302] name[302,305] ;[305,306] )[316,317] {[318,319] if[332,334] ([335,336] num[336,337] &[338,339] name[340,341] .[341,342] name[342,347] ||[348,350] null[351,355] ==/!=/===/!==[356,359] name[360,361] .[361,362] name[362,367] ||[368,370] num[371,372] ==/!=/===/!==[373,376] name[377,378] .[378,379] name[379,382] )[382,383] continue[384,392] name[393,394] ;[394,395] ([408,409] name[409,410] .[410,411] name[411,416] .[416,417] return[417,423] =[424,425] name[426,427] )[427,428] ,[428,429] ([430,431] name[431,432] =[433,434] name[435,436] .[436,437] name[437,442] )[442,443] ;[443,444] }[453,454] if[463,465] ([466,467] !/~[467,468] ([468,469] num[469,470] &[471,472] name[473,474] .[474,475] name[475,480] )[480,481] )[481,482] return[483,489] name[490,491] .[491,492] name[492,501] ;[501,502] }[507,508] }[509,510] end=511
```

## parses: tree

```
Program[0,511] sourceType="module"
  body: ExportNamedDeclaration[0,510]
    declaration: FunctionDeclaration[7,510]
      id: Identifier[16,18] name="Nj"
      params: Identifier[19,20] name="a"
      body: BlockStatement[22,510]
        body: LabeledStatement[28,508]
          label: Identifier[28,29] name="a"
          body: ForStatement[31,508]
            body: BlockStatement[40,508]
              body[0]: ForStatement[50,180]
                test: BinaryExpression[57,75] operator="==="
                  left: Literal[57,61] raw="null"
                  right: MemberExpression[66,75]
                    object: Identifier[66,67] name="a"
                    property: Identifier[68,75] name="sibling"
                body: BlockStatement[79,180]
                  body[0]: IfStatement[93,144]
                    test: LogicalExpression[97,130] operator="||"
                      left: BinaryExpression[97,114] operator="==="
                        left: Literal[97,101] raw="null"
                        right: MemberExpression[106,114]
                          object: Identifier[106,107] name="a"
                          property: Identifier[108,114] name="return"
                      right: CallExpression[118,130]
                        callee: Identifier[118,120] name="Mj"
                        arguments: MemberExpression[121,129]
                          object: Identifier[121,122] name="a"
                          property: Identifier[123,129] name="return"
                    consequent: ReturnStatement[132,144]
                      argument: Literal[139,143] raw="null"
                  body[1]: ExpressionStatement[157,170]
                    expression: AssignmentExpression[157,169] operator="="
                      left: Identifier[157,158] name="a"
                      right: MemberExpression[161,169]
                        object: Identifier[161,162] name="a"
                        property: Identifier[163,169] name="return"
              body[1]: ForStatement[189,454]
                init: SequenceExpression[207,249]
                  expressions[0]: AssignmentExpression[207,234] operator="="
                    left: MemberExpression[207,223]
                      object: MemberExpression[207,216]
                        object: Identifier[207,208] name="a"
                        property: Identifier[209,216] name="sibling"
                      property: Identifier[217,223] name="return"
                    right: MemberExpression[226,234]
                      object: Identifier[226,227] name="a"
                      property: Identifier[228,234] name="return"
                  expressions[1]: AssignmentExpression[236,249] operator="="
                    left: Identifier[236,237] name="a"
                    right: MemberExpression[240,249]
                      object: Identifier[240,241] name="a"
                      property: Identifier[242,249] name="sibling"
                test: LogicalExpression[263,305] operator="&&"
                  left: LogicalExpression[263,289] operator="&&"
                    left: BinaryExpression[263,274] operator="!=="
                      left: Literal[263,264] value=5 raw="5"
                      right: MemberExpression[269,274]
                        object: Identifier[269,270] name="a"
                        property: Identifier[271,274] name="tag"
                    right: BinaryExpression[278,289] operator="!=="
                      left: Literal[278,279] value=6 raw="6"
                      right: MemberExpression[284,289]
                        object: Identifier[284,285] name="a"
                        property: Identifier[286,289] name="tag"
                  right: BinaryExpression[293,305] operator="!=="
                    left: Literal[293,295] value=18 raw="18"
                    right: MemberExpression[300,305]
                      object: Identifier[300,301] name="a"
                      property: Identifier[302,305] name="tag"
                body: BlockStatement[318,454]
                  body[0]: IfStatement[332,395]
                    test: LogicalExpression[336,382] operator="||"
                      left: LogicalExpression[336,367] operator="||"
                        left: BinaryExpression[336,347] operator="&"
                          left: Literal[336,337] value=2 raw="2"
                          right: MemberExpression[340,347]
                            object: Identifier[340,341] name="a"
                            property: Identifier[342,347] name="flags"
                        right: BinaryExpression[351,367] operator="==="
                          left: Literal[351,355] raw="null"
                          right: MemberExpression[360,367]
                            object: Identifier[360,361] name="a"
                            property: Identifier[362,367] name="child"
                      right: BinaryExpression[371,382] operator="==="
                        left: Literal[371,372] value=4 raw="4"
                        right: MemberExpression[377,382]
                          object: Identifier[377,378] name="a"
                          property: Identifier[379,382] name="tag"
                    consequent: ContinueStatement[384,395]
                      label: Identifier[393,394] name="a"
                  body[1]: ExpressionStatement[408,444]
                    expression: SequenceExpression[408,443]
                      expressions[0]: AssignmentExpression[409,427] operator="="
                        left: MemberExpression[409,423]
                          object: MemberExpression[409,416]
                            object: Identifier[409,410] name="a"
                            property: Identifier[411,416] name="child"
                          property: Identifier[417,423] name="return"
                        right: Identifier[426,427] name="a"
                      expressions[1]: AssignmentExpression[431,442] operator="="
                        left: Identifier[431,432] name="a"
                        right: MemberExpression[435,442]
                          object: Identifier[435,436] name="a"
                          property: Identifier[437,442] name="child"
              body[2]: IfStatement[463,502]
                test: UnaryExpression[467,481] prefix operator="!"
                  argument: BinaryExpression[469,480] operator="&"
                    left: Literal[469,470] value=2 raw="2"
                    right: MemberExpression[473,480]
                      object: Identifier[473,474] name="a"
                      property: Identifier[475,480] name="flags"
                consequent: ReturnStatement[483,502]
                  argument: MemberExpression[490,501]
                    object: Identifier[490,491] name="a"
                    property: Identifier[492,501] name="stateNode"
```

## prints {"mode":"beautify"}: code

```
export function Nj(a) {
  a: for (;;) {
    for (;null === a.sibling;) {
      if (null === a.return || Mj(a.return)) return null;
      a = a.return;
    }
    for (
      a.sibling.return = a.return, a = a.sibling; 5 !== a.tag && 6 !== a.tag &&
        18 !== a.tag;
    ) {
      if (2 & a.flags || null === a.child || 4 === a.tag) continue a;
      a.child.return = a, a = a.child;
    }
    if (!(2 & a.flags)) return a.stateNode;
  }
}
```

## prints {"mode":"minify"}: code

```
export function Nj(a){a:for(;;){for(;null===a.sibling;){if(null===a.return||Mj(a.return))return null;a=a.return}for(a.sibling.return=a.return,a=a.sibling;5!==a.tag&&6!==a.tag&&18!==a.tag;){if(2&a.flags||null===a.child||4===a.tag)continue a;a.child.return=a,a=a.child}if(!(2&a.flags))return a.stateNode}}
```

## prints {"compress":{"defaults":true,"toplevel":true,"passes":1},"mangle":false,"mode":"minify"}: code

```
export function Nj(a){a:for(;;){for(;null===a.sibling;){if(null===a.return||Mj(a.return))return null;a=a.return}for(a.sibling.return=a.return,a=a.sibling;5!==a.tag&&6!==a.tag&&18!==a.tag;){if(2&a.flags||null===a.child||4===a.tag)continue a;a.child.return=a,a=a.child}if(!(2&a.flags))return a.stateNode}}
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":true,"ecma":2020,"mode":"minify"}: code

```
export function Nj(r){r:for(;;){for(;null===r.sibling;){if(null===r.return||Mj(r.return))return null;r=r.return}for(r.sibling.return=r.return,r=r.sibling;5!==r.tag&&6!==r.tag&&18!==r.tag;){if(2&r.flags||null===r.child||4===r.tag)continue r;r.child.return=r,r=r.child}if(!(2&r.flags))return r.stateNode}}
```

## prints {"mode":"copy"}: code

```
export function Nj(a) {
    a: for (;;) {
        for (; null === a.sibling; ) {
            if (null === a.return || Mj(a.return)) return null;
            a = a.return;
        }
        for (
            a.sibling.return = a.return, a = a.sibling;
            5 !== a.tag && 6 !== a.tag && 18 !== a.tag;

        ) {
            if (2 & a.flags || null === a.child || 4 === a.tag) continue a;
            (a.child.return = a), (a = a.child);
        }
        if (!(2 & a.flags)) return a.stateNode;
    }
}

```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
export function Nj(a){a:for(;;){for(;null===a.sibling;){if(null===a.return||Mj(a.return))return null;a=a.return}for(a.sibling.return=a.return,a=a.sibling;5!==a.tag&&6!==a.tag&&18!==a.tag;){if(2&a.flags||null===a.child||4===a.tag)continue a;a.child.return=a,a=a.child}if(!(2&a.flags))return a.stateNode}}
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true}: code

```
export function Nj(a){a:for(;;){for(;null===a.sibling;){if(null===a.return||Mj(a.return))return null;a=a.return}for(a.sibling.return=a.return,a=a.sibling;5!==a.tag&&6!==a.tag&&18!==a.tag;){if(2&a.flags||null===a.child||4===a.tag)continue a;a.child.return=a,a=a.child}if(!(2&a.flags))return a.stateNode}}
```
