## tokenizes: tokens

```
export[0,6] function[7,15] name[16,18] ([18,19] name[19,20] )[20,21] {[22,23] name[28,29] :[29,30] for[31,34] ([35,36] ;[36,37] ;[37,38] )[38,39] {[40,41] for[50,53] ([54,55] ;[55,56] null[57,61] ==/!=/===/!==[62,65] name[66,67] .[67,68] name[68,75] ;[75,76] )[77,78] {[79,80] if[93,95] ([96,97] null[97,101] ==/!=/===/!==[102,105] name[106,107] .[107,108] return[108,114] ||[115,117] name[118,120] ([120,121] name[121,122] .[122,123] return[123,129] )[129,130] )[130,131] return[132,138] null[139,143] ;[143,144] name[157,158] =[159,160] name[161,162] .[162,163] return[163,169] ;[169,170] }[179,180] for[189,192] ([193,194] name[207,208] .[208,209] name[209,216] .[216,217] return[217,223] =[224,225] name[226,227] .[227,228] return[228,234] ,[234,235] name[236,237] =[238,239] name[240,241] .[241,242] name[242,249] ;[249,250] num[263,264] ==/!=/===/!==[265,268] name[269,270] .[270,271] name[271,274] &&[275,277] num[278,279] ==/!=/===/!==[280,283] name[284,285] .[285,286] name[286,289] &&[290,292] num[293,295] ==/!=/===/!==[296,299] name[300,301] .[301,302] name[302,305] ;[305,306] )[316,317] {[318,319] if[332,334] ([335,336] num[336,337] &[338,339] name[340,341] .[341,342] name[342,347] )[347,348] continue[349,357] name[358,359] ;[359,360] if[373,375] ([376,377] null[377,381] ==/!=/===/!==[382,385] name[386,387] .[387,388] name[388,393] ||[394,396] num[397,398] ==/!=/===/!==[399,402] name[403,404] .[404,405] name[405,408] )[408,409] continue[410,418] name[419,420] ;[420,421] ([434,435] name[435,436] .[436,437] name[437,442] .[442,443] return[443,449] =[450,451] name[452,453] )[453,454] ,[454,455] ([456,457] name[457,458] =[459,460] name[461,462] .[462,463] name[463,468] )[468,469] ;[469,470] }[479,480] if[489,491] ([492,493] !/~[493,494] ([494,495] num[495,496] &[497,498] name[499,500] .[500,501] name[501,506] )[506,507] )[507,508] return[509,515] name[516,517] .[517,518] name[518,527] ;[527,528] }[533,534] }[535,536] end=537
```

## parses: tree

```
Program[0,537] sourceType="module"
  body: ExportNamedDeclaration[0,536]
    declaration: FunctionDeclaration[7,536]
      id: Identifier[16,18] name="Nj"
      params: Identifier[19,20] name="a"
      body: BlockStatement[22,536]
        body: LabeledStatement[28,534]
          label: Identifier[28,29] name="a"
          body: ForStatement[31,534]
            body: BlockStatement[40,534]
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
              body[1]: ForStatement[189,480]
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
                body: BlockStatement[318,480]
                  body[0]: IfStatement[332,360]
                    test: BinaryExpression[336,347] operator="&"
                      left: Literal[336,337] value=2 raw="2"
                      right: MemberExpression[340,347]
                        object: Identifier[340,341] name="a"
                        property: Identifier[342,347] name="flags"
                    consequent: ContinueStatement[349,360]
                      label: Identifier[358,359] name="a"
                  body[1]: IfStatement[373,421]
                    test: LogicalExpression[377,408] operator="||"
                      left: BinaryExpression[377,393] operator="==="
                        left: Literal[377,381] raw="null"
                        right: MemberExpression[386,393]
                          object: Identifier[386,387] name="a"
                          property: Identifier[388,393] name="child"
                      right: BinaryExpression[397,408] operator="==="
                        left: Literal[397,398] value=4 raw="4"
                        right: MemberExpression[403,408]
                          object: Identifier[403,404] name="a"
                          property: Identifier[405,408] name="tag"
                    consequent: ContinueStatement[410,421]
                      label: Identifier[419,420] name="a"
                  body[2]: ExpressionStatement[434,470]
                    expression: SequenceExpression[434,469]
                      expressions[0]: AssignmentExpression[435,453] operator="="
                        left: MemberExpression[435,449]
                          object: MemberExpression[435,442]
                            object: Identifier[435,436] name="a"
                            property: Identifier[437,442] name="child"
                          property: Identifier[443,449] name="return"
                        right: Identifier[452,453] name="a"
                      expressions[1]: AssignmentExpression[457,468] operator="="
                        left: Identifier[457,458] name="a"
                        right: MemberExpression[461,468]
                          object: Identifier[461,462] name="a"
                          property: Identifier[463,468] name="child"
              body[2]: IfStatement[489,528]
                test: UnaryExpression[493,507] prefix operator="!"
                  argument: BinaryExpression[495,506] operator="&"
                    left: Literal[495,496] value=2 raw="2"
                    right: MemberExpression[499,506]
                      object: Identifier[499,500] name="a"
                      property: Identifier[501,506] name="flags"
                consequent: ReturnStatement[509,528]
                  argument: MemberExpression[516,527]
                    object: Identifier[516,517] name="a"
                    property: Identifier[518,527] name="stateNode"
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
      if (2 & a.flags) continue a;
      if (null === a.child || 4 === a.tag) continue a;
      a.child.return = a, a = a.child;
    }
    if (!(2 & a.flags)) return a.stateNode;
  }
}
```

## prints {"mode":"minify"}: code

```
export function Nj(a){a:for(;;){for(;null===a.sibling;){if(null===a.return||Mj(a.return))return null;a=a.return}for(a.sibling.return=a.return,a=a.sibling;5!==a.tag&&6!==a.tag&&18!==a.tag;){if(2&a.flags)continue a;if(null===a.child||4===a.tag)continue a;a.child.return=a,a=a.child}if(!(2&a.flags))return a.stateNode}}
```

## prints {"compress":{"defaults":true,"toplevel":true,"passes":1},"mangle":false,"mode":"minify"}: code

```
export function Nj(a){a:for(;;){for(;null===a.sibling;){if(null===a.return||Mj(a.return))return null;a=a.return}for(a.sibling.return=a.return,a=a.sibling;5!==a.tag&&6!==a.tag&&18!==a.tag;){if(2&a.flags||null===a.child||4===a.tag)continue a;a.child.return=a,a=a.child}if(!(2&a.flags))return a.stateNode}}
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":true,"ecma":2020,"mode":"minify"}: code

```
export function Nj(n){n:for(;;){for(;null===n.sibling;){if(null===n.return||Mj(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;5!==n.tag&&6!==n.tag&&18!==n.tag;){if(2&n.flags||null===n.child||4===n.tag)continue n;n.child.return=n,n=n.child}if(!(2&n.flags))return n.stateNode}}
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
            if (2 & a.flags) continue a;
            if (null === a.child || 4 === a.tag) continue a;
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
