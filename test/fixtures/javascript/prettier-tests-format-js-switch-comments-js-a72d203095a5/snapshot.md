## tokenizes: tokens

```
switch[0,6] ([7,8] true[8,12] )[12,13] {[14,15] case[18,22] true[23,27] :[27,28] comment[31,56|33,56|31,33]// case[60,64] false[65,70] :[70,71] }[72,73] switch[75,81] ([82,83] true[83,87] )[87,88] {[89,90] case[93,97] true[98,102] :[102,103] comment[107,132|109,132|107,109]// case[135,139] false[140,145] :[145,146] }[147,148] switch[150,156] ([156,157] name[157,158] )[158,159] {[160,161] case[164,168] name[169,170] :[170,171] {[172,173] }[176,177] comment[181,189|183,189|181,183]// case[193,197] name[198,199] :[199,200] {[201,202] }[205,206] }[207,208] switch[210,216] ([216,217] name[217,218] )[218,219] {[220,221] default[224,231] :[231,232] comment[233,243|235,243|233,235]// break[248,253] ;[253,254] }[255,256] switch[258,264] ([264,265] name[265,266] )[266,267] {[268,269] default[272,279] :[279,280] comment[281,291|283,291|281,283]// {[296,297] break[297,302] ;[302,303] }[303,304] }[305,306] switch[308,314] ([314,315] name[315,316] )[316,317] {[318,319] default[322,329] :[329,330] {[331,332] comment[332,342|334,342|332,334]// break[347,352] ;[352,353] }[353,354] }[355,356] switch[358,364] ([364,365] name[365,366] )[366,367] {[368,369] default[372,379] :[379,380] comment[381,394|383,392|381,383]/* break[399,404] ;[404,405] }[406,407] switch[409,415] ([415,416] name[416,417] )[417,418] {[419,420] default[423,430] :[430,431] comment[432,445|434,443|432,434]/* {[450,451] break[451,456] ;[456,457] }[457,458] }[459,460] switch[462,468] ([468,469] name[469,470] )[470,471] {[472,473] default[476,483] :[483,484] {[485,486] comment[486,499|488,497|486,488]/* break[504,509] ;[509,510] }[510,511] }[512,513] switch[515,521] ([521,522] name[522,523] )[523,524] {[525,526] default[529,536] :[536,537] comment[538,551|540,549|538,540]/* {[552,553] break[558,563] ;[563,564] }[564,565] }[566,567] end=568
```

## parses: tree

```
Program[0,568] sourceType="module"
  body[0]: SwitchStatement[0,73]
    discriminant: Literal[8,12] value=true raw="true"
    cases[0]: SwitchCase[18,28]
      test: Literal[23,27] value=true raw="true"
    cases[1]: SwitchCase[60,71]
      test: Literal[65,70] value=false raw="false"
  body[1]: SwitchStatement[75,148]
    discriminant: Literal[83,87] value=true raw="true"
    cases[0]: SwitchCase[93,103]
      test: Literal[98,102] value=true raw="true"
    cases[1]: SwitchCase[135,146]
      test: Literal[140,145] value=false raw="false"
  body[2]: SwitchStatement[150,208]
    discriminant: Identifier[157,158] name="x"
    cases[0]: SwitchCase[164,177]
      test: Identifier[169,170] name="x"
      consequent: BlockStatement[172,177]
    cases[1]: SwitchCase[193,206]
      test: Identifier[198,199] name="y"
      consequent: BlockStatement[201,206]
  body[3]: SwitchStatement[210,256]
    discriminant: Identifier[217,218] name="x"
    cases: SwitchCase[224,254]
      consequent: BreakStatement[248,254]
  body[4]: SwitchStatement[258,306]
    discriminant: Identifier[265,266] name="x"
    cases: SwitchCase[272,304]
      consequent: BlockStatement[296,304]
        body: BreakStatement[297,303]
  body[5]: SwitchStatement[308,356]
    discriminant: Identifier[315,316] name="x"
    cases: SwitchCase[322,354]
      consequent: BlockStatement[331,354]
        body: BreakStatement[347,353]
  body[6]: SwitchStatement[358,407]
    discriminant: Identifier[365,366] name="x"
    cases: SwitchCase[372,405]
      consequent: BreakStatement[399,405]
  body[7]: SwitchStatement[409,460]
    discriminant: Identifier[416,417] name="x"
    cases: SwitchCase[423,458]
      consequent: BlockStatement[450,458]
        body: BreakStatement[451,457]
  body[8]: SwitchStatement[462,513]
    discriminant: Identifier[469,470] name="x"
    cases: SwitchCase[476,511]
      consequent: BlockStatement[485,511]
        body: BreakStatement[504,510]
  body[9]: SwitchStatement[515,567]
    discriminant: Identifier[522,523] name="x"
    cases: SwitchCase[529,565]
      consequent: BlockStatement[552,565]
        body: BreakStatement[558,564]
```

## prints {"mode":"beautify"}: code

```
switch (true) {
  case true:
  case false:
}

switch (true) {
  case true:
  case false:
}

switch (x) {
  case x:
  {}
  case y:
  {}
}

switch (x) {
  default:
  break;
}

switch (x) {
  default:
  {
    break;
  }
}

switch (x) {
  default:
  {
    break;
  }
}

switch (x) {
  default:
  break;
}

switch (x) {
  default:
  {
    break;
  }
}

switch (x) {
  default:
  {
    break;
  }
}

switch (x) {
  default:
  {
    break;
  }
}
```

## prints {"mode":"minify"}: code

```
switch(true){case true:case false:}switch(true){case true:case false:}switch(x){case x:{}case y:{}}switch(x){default:break}switch(x){default:{break}}switch(x){default:{break}}switch(x){default:break}switch(x){default:{break}}switch(x){default:{break}}switch(x){default:{break}}
```

## prints {"mode":"copy"}: code

```
switch (true) {
  case true:
  // Good luck getting here

  case false:
}

switch (true) {
  case true:

  // Good luck getting here
  case false:
}

switch(x) {
  case x: {
  }

  // other

  case y: {
  }
}

switch(x) {
  default: // comment
    break;
}

switch(x) {
  default: // comment
    {break;}
}

switch(x) {
  default: {// comment
    break;}
}

switch(x) {
  default: /* comment */
    break;
}

switch(x) {
  default: /* comment */
    {break;}
}

switch(x) {
  default: {/* comment */
    break;}
}

switch(x) {
  default: /* comment */ {
    break;}
}

```
