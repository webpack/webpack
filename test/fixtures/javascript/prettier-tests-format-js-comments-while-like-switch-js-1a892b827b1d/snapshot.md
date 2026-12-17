## tokenizes: tokens

```
switch[0,6] ([6,7] true[12,16] comment[21,25|23,25|21,23]// )[28,29] {[30,31] }[31,32] switch[34,40] ([40,41] true[41,45] )[45,46] comment[46,50|48,50|46,48]// {[51,52] }[52,53] switch[55,61] ([61,62] true[62,66] )[66,67] comment[68,73|70,73|68,70]// {[74,75] }[75,76] switch[78,84] ([84,85] true[85,89] )[89,90] {[90,91] }[91,92] comment[92,96|94,96|92,94]// switch[98,104] ([104,105] true[105,109] )[109,110] comment[110,115|112,113|110,112]/* {[115,116] }[116,117] switch[119,125] ([125,126] true[129,133] comment[134,138|136,138|134,136]// &&[141,143] true[144,148] comment[149,154|151,154|149,151]// )[157,158] {[158,159] }[159,160] switch[162,168] ([168,169] true[169,173] )[173,174] {[175,176] }[176,177] comment[178,182|180,182|178,180]// switch[184,190] ([191,192] num[192,193] )[193,194] {[195,196] comment[196,206|198,206|196,198]// }[207,208] switch[210,216] ([217,218] num[218,219] )[219,220] {[221,222] comment[225,235|227,235|225,227]// }[236,237] switch[239,245] ([246,247] num[247,248] )[248,249] {[250,251] comment[251,264|253,262|251,253]/* }[264,265] switch[267,273] ([274,275] ([275,276] num[276,277] ,[277,278] num[279,280] comment[280,293|282,291|280,282]/* )[293,294] )[294,295] {[296,297] }[297,298] end=299
```

## parses: tree

```
Program[0,299] sourceType="module"
  body[0]: SwitchStatement[0,32]
    discriminant: Literal[12,16] value=true raw="true"
  body[1]: SwitchStatement[34,53]
    discriminant: Literal[41,45] value=true raw="true"
  body[2]: SwitchStatement[55,76]
    discriminant: Literal[62,66] value=true raw="true"
  body[3]: SwitchStatement[78,92]
    discriminant: Literal[85,89] value=true raw="true"
  body[4]: SwitchStatement[98,117]
    discriminant: Literal[105,109] value=true raw="true"
  body[5]: SwitchStatement[119,160]
    discriminant: LogicalExpression[129,148] operator="&&"
      left: Literal[129,133] value=true raw="true"
      right: Literal[144,148] value=true raw="true"
  body[6]: SwitchStatement[162,177]
    discriminant: Literal[169,173] value=true raw="true"
  body[7]: SwitchStatement[184,208]
    discriminant: Literal[192,193] value=0 raw="0"
  body[8]: SwitchStatement[210,237]
    discriminant: Literal[218,219] value=0 raw="0"
  body[9]: SwitchStatement[239,265]
    discriminant: Literal[247,248] value=0 raw="0"
  body[10]: SwitchStatement[267,298]
    discriminant: SequenceExpression[276,280]
      expressions[0]: Literal[276,277] value=0 raw="0"
      expressions[1]: Literal[279,280] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
switch (true) {}

switch (true) {}

switch (true) {}

switch (true) {}
switch (true) {}

switch (true && true) {}

switch (true) {}
switch (0) {}

switch (0) {}

switch (0) {}

switch (0, 0) {}
```

## prints {"mode":"minify"}: code

```
switch(true){}switch(true){}switch(true){}switch(true){}switch(true){}switch(true&&true){}switch(true){}switch(0){}switch(0){}switch(0){}switch(0,0){}
```

## prints {"mode":"copy"}: code

```
switch(
    true
    // 1
  ) {}

switch(true)// 2
{}

switch(true)
// 22
{}

switch(true){}// 3

switch(true)/*4*/{}

switch(
  true // 5
  && true // 52
  ){}

switch(true) {} // 6

switch (0) {// comment
}

switch (0) {
  // comment
}

switch (0) {/* comment */}

switch ((0, 0/* comment */)) {}

```
