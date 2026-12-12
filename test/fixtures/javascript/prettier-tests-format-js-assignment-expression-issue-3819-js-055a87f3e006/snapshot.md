## tokenizes: tokens

```
this[0,4] .[4,5] name[5,10] .[10,11] name[11,16] .[16,17] name[17,38] =[45,46] this[47,51] .[51,52] name[52,57] .[57,58] name[58,63] .[63,64] name[64,85] =[92,93] this[94,98] .[98,99] name[99,104] .[104,105] name[105,110] .[110,111] name[111,132] =[139,140] this[141,145] .[145,146] name[146,151] .[151,152] name[152,157] .[157,158] name[158,179] =[186,187] this[188,192] .[192,193] name[193,198] .[198,199] name[199,204] .[204,205] name[205,226] =[233,234] this[235,239] .[239,240] name[240,245] .[245,246] name[246,251] .[251,252] name[252,273] =[280,281] this[282,286] .[286,287] name[287,292] .[292,293] name[293,298] .[298,299] name[299,320] =[327,328] this[329,333] .[333,334] name[334,339] .[339,340] name[340,345] .[345,346] name[346,367] =[374,375] ([376,377] )[377,378] =>[379,381] {[382,383] return[392,398] string[399,406|400,405]="dummy" ;[406,407] }[414,415] ;[415,416] end=417
```

## parses: tree

```
Program[0,417] sourceType="module"
  body: ExpressionStatement[0,416]
    expression: AssignmentExpression[0,415] operator="="
      left: MemberExpression[0,38]
        object: MemberExpression[0,16]
          object: MemberExpression[0,10]
            object: ThisExpression[0,4]
            property: Identifier[5,10] name="dummy"
          property: Identifier[11,16] name="type1"
        property: Identifier[17,38] name="dummyPropertyFunction"
      right: AssignmentExpression[47,415] operator="="
        left: MemberExpression[47,85]
          object: MemberExpression[47,63]
            object: MemberExpression[47,57]
              object: ThisExpression[47,51]
              property: Identifier[52,57] name="dummy"
            property: Identifier[58,63] name="type2"
          property: Identifier[64,85] name="dummyPropertyFunction"
        right: AssignmentExpression[94,415] operator="="
          left: MemberExpression[94,132]
            object: MemberExpression[94,110]
              object: MemberExpression[94,104]
                object: ThisExpression[94,98]
                property: Identifier[99,104] name="dummy"
              property: Identifier[105,110] name="type3"
            property: Identifier[111,132] name="dummyPropertyFunction"
          right: AssignmentExpression[141,415] operator="="
            left: MemberExpression[141,179]
              object: MemberExpression[141,157]
                object: MemberExpression[141,151]
                  object: ThisExpression[141,145]
                  property: Identifier[146,151] name="dummy"
                property: Identifier[152,157] name="type4"
              property: Identifier[158,179] name="dummyPropertyFunction"
            right: AssignmentExpression[188,415] operator="="
              left: MemberExpression[188,226]
                object: MemberExpression[188,204]
                  object: MemberExpression[188,198]
                    object: ThisExpression[188,192]
                    property: Identifier[193,198] name="dummy"
                  property: Identifier[199,204] name="type5"
                property: Identifier[205,226] name="dummyPropertyFunction"
              right: AssignmentExpression[235,415] operator="="
                left: MemberExpression[235,273]
                  object: MemberExpression[235,251]
                    object: MemberExpression[235,245]
                      object: ThisExpression[235,239]
                      property: Identifier[240,245] name="dummy"
                    property: Identifier[246,251] name="type6"
                  property: Identifier[252,273] name="dummyPropertyFunction"
                right: AssignmentExpression[282,415] operator="="
                  left: MemberExpression[282,320]
                    object: MemberExpression[282,298]
                      object: MemberExpression[282,292]
                        object: ThisExpression[282,286]
                        property: Identifier[287,292] name="dummy"
                      property: Identifier[293,298] name="type7"
                    property: Identifier[299,320] name="dummyPropertyFunction"
                  right: AssignmentExpression[329,415] operator="="
                    left: MemberExpression[329,367]
                      object: MemberExpression[329,345]
                        object: MemberExpression[329,339]
                          object: ThisExpression[329,333]
                          property: Identifier[334,339] name="dummy"
                        property: Identifier[340,345] name="type8"
                      property: Identifier[346,367] name="dummyPropertyFunction"
                    right: ArrowFunctionExpression[376,415]
                      body: BlockStatement[382,415]
                        body: ReturnStatement[392,407]
                          argument: Literal[399,406] value="dummy" raw="'dummy'"
```

## prints {"mode":"beautify"}: code

```
this.dummy.type1.dummyPropertyFunction =
  this.dummy.type2.dummyPropertyFunction =
    this.dummy.type3.dummyPropertyFunction =
      this.dummy.type4.dummyPropertyFunction =
        this.dummy.type5.dummyPropertyFunction =
          this.dummy.type6.dummyPropertyFunction =
            this.dummy.type7.dummyPropertyFunction =
              this.dummy.type8.dummyPropertyFunction = () => "dummy";
```

## prints {"mode":"minify"}: code

```
this.dummy.type1.dummyPropertyFunction=this.dummy.type2.dummyPropertyFunction=this.dummy.type3.dummyPropertyFunction=this.dummy.type4.dummyPropertyFunction=this.dummy.type5.dummyPropertyFunction=this.dummy.type6.dummyPropertyFunction=this.dummy.type7.dummyPropertyFunction=this.dummy.type8.dummyPropertyFunction=()=>"dummy";
```

## prints {"mode":"copy"}: code

```
this.dummy.type1.dummyPropertyFunction
      = this.dummy.type2.dummyPropertyFunction
      = this.dummy.type3.dummyPropertyFunction
      = this.dummy.type4.dummyPropertyFunction
      = this.dummy.type5.dummyPropertyFunction
      = this.dummy.type6.dummyPropertyFunction
      = this.dummy.type7.dummyPropertyFunction
      = this.dummy.type8.dummyPropertyFunction
      = () => {
        return 'dummy';
      };

```
