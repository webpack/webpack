## tokenizes: tokens

```
name[0,1] =[2,3] [[4,5] name[5,9] .[9,10] name[10,13] ([13,14] name[14,15] ,[15,16] num[17,18] )[18,19] ,[19,20] name[21,25] .[25,26] name[26,29] ([29,30] num[30,31] ,[31,32] name[33,34] )[34,35] ,[35,36] name[37,41] .[41,42] name[42,45] ([45,46] name[46,47] ,[47,48] name[49,50] )[50,51] ,[51,52] name[53,57] .[57,58] name[58,61] ([61,62] name[62,63] +/-[64,65] name[66,67] ,[67,68] num[69,70] )[70,71] ][71,72] ;[72,73] name[74,75] =[76,77] +/-[78,79] name[79,83] .[83,84] name[84,87] ([87,88] name[88,89] ,[89,90] num[91,92] )[92,93] ;[93,94] name[95,96] =[97,98] name[99,103] .[103,104] name[104,107] ([107,108] name[108,109] ,[109,110] num[111,112] )[112,113] .[113,114] name[114,121] ([121,122] )[122,123] ;[123,124] name[125,126] =[127,128] name[129,133] .[133,134] name[134,137] ([137,138] +/-[138,139] name[139,140] ,[140,141] num[142,143] )[143,144] +/-[145,146] name[147,151] .[151,152] name[152,155] ([155,156] num[156,157] ,[157,158] +/-[159,160] name[160,161] )[161,162] +/-[163,164] name[165,169] .[169,170] name[170,173] ([173,174] name[174,178] .[178,179] name[179,182] ([182,183] name[183,184] ,[184,185] num[186,187] )[187,188] ,[188,189] num[190,191] )[191,192] ;[192,193] name[194,195] =[196,197] name[198,199] *[200,201] name[202,206] .[206,207] name[207,210] ([210,211] name[211,212] ,[212,213] num[214,217] )[217,218] +/-[219,220] name[221,225] .[225,226] name[226,229] ([229,230] name[230,231] ,[231,232] num[233,237] )[237,238] ;[238,239] name[240,244] .[244,245] name[245,248] ([248,249] {[249,250] name[251,258] :[258,259] name[260,261] }[262,263] ,[263,264] num[265,266] )[266,267] ;[267,268] name[269,270] =[271,272] name[273,277] .[277,278] name[278,281] ([281,282] num[282,284]=2n ,[284,285] name[286,287] )[287,288] ;[288,289] function[290,298] name[299,300] ([300,301] name[301,305] )[305,306] {[307,308] return[310,316] name[317,321] .[321,322] name[322,325] ([325,326] name[326,327] ,[327,328] num[329,330] )[330,331] ;[331,332] }[333,334] name[335,336] =[337,338] [[339,340] name[340,344] .[344,345] name[345,348] ([348,349] num[349,350] ,[350,351] num[352,353] )[353,354] ,[354,355] name[356,360] .[360,361] name[361,364] ([364,365] num[365,366] ,[366,367] num[368,371] )[371,372] ,[372,373] name[374,378] .[378,379] name[379,382] ([382,383] +/-[383,384] num[384,385] ,[385,386] num[387,388] )[388,389] ][389,390] ;[390,391] end=392
```

## parses: tree

```
Program[0,392] sourceType="module"
  body[0]: ExpressionStatement[0,73]
    expression: AssignmentExpression[0,72] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[4,72]
        elements[0]: CallExpression[5,19]
          callee: MemberExpression[5,13]
            object: Identifier[5,9] name="Math"
            property: Identifier[10,13] name="pow"
          arguments[0]: Identifier[14,15] name="a"
          arguments[1]: Literal[17,18] value=3 raw="3"
        elements[1]: CallExpression[21,35]
          callee: MemberExpression[21,29]
            object: Identifier[21,25] name="Math"
            property: Identifier[26,29] name="pow"
          arguments[0]: Literal[30,31] value=2 raw="2"
          arguments[1]: Identifier[33,34] name="b"
        elements[2]: CallExpression[37,51]
          callee: MemberExpression[37,45]
            object: Identifier[37,41] name="Math"
            property: Identifier[42,45] name="pow"
          arguments[0]: Identifier[46,47] name="a"
          arguments[1]: Identifier[49,50] name="b"
        elements[3]: CallExpression[53,71]
          callee: MemberExpression[53,61]
            object: Identifier[53,57] name="Math"
            property: Identifier[58,61] name="pow"
          arguments[0]: BinaryExpression[62,67] operator="+"
            left: Identifier[62,63] name="a"
            right: Identifier[66,67] name="b"
          arguments[1]: Literal[69,70] value=2 raw="2"
  body[1]: ExpressionStatement[74,94]
    expression: AssignmentExpression[74,93] operator="="
      left: Identifier[74,75] name="x"
      right: UnaryExpression[78,93] prefix operator="-"
        argument: CallExpression[79,93]
          callee: MemberExpression[79,87]
            object: Identifier[79,83] name="Math"
            property: Identifier[84,87] name="pow"
          arguments[0]: Identifier[88,89] name="a"
          arguments[1]: Literal[91,92] value=2 raw="2"
  body[2]: ExpressionStatement[95,124]
    expression: AssignmentExpression[95,123] operator="="
      left: Identifier[95,96] name="x"
      right: CallExpression[99,123]
        callee: MemberExpression[99,121]
          object: CallExpression[99,113]
            callee: MemberExpression[99,107]
              object: Identifier[99,103] name="Math"
              property: Identifier[104,107] name="pow"
            arguments[0]: Identifier[108,109] name="a"
            arguments[1]: Literal[111,112] value=2 raw="2"
          property: Identifier[114,121] name="toFixed"
  body[3]: ExpressionStatement[125,193]
    expression: AssignmentExpression[125,192] operator="="
      left: Identifier[125,126] name="x"
      right: BinaryExpression[129,192] operator="+"
        left: BinaryExpression[129,162] operator="+"
          left: CallExpression[129,144]
            callee: MemberExpression[129,137]
              object: Identifier[129,133] name="Math"
              property: Identifier[134,137] name="pow"
            arguments[0]: UnaryExpression[138,140] prefix operator="-"
              argument: Identifier[139,140] name="a"
            arguments[1]: Literal[142,143] value=2 raw="2"
          right: CallExpression[147,162]
            callee: MemberExpression[147,155]
              object: Identifier[147,151] name="Math"
              property: Identifier[152,155] name="pow"
            arguments[0]: Literal[156,157] value=2 raw="2"
            arguments[1]: UnaryExpression[159,161] prefix operator="-"
              argument: Identifier[160,161] name="a"
        right: CallExpression[165,192]
          callee: MemberExpression[165,173]
            object: Identifier[165,169] name="Math"
            property: Identifier[170,173] name="pow"
          arguments[0]: CallExpression[174,188]
            callee: MemberExpression[174,182]
              object: Identifier[174,178] name="Math"
              property: Identifier[179,182] name="pow"
            arguments[0]: Identifier[183,184] name="a"
            arguments[1]: Literal[186,187] value=2 raw="2"
          arguments[1]: Literal[190,191] value=2 raw="2"
  body[4]: ExpressionStatement[194,239]
    expression: AssignmentExpression[194,238] operator="="
      left: Identifier[194,195] name="x"
      right: BinaryExpression[198,238] operator="+"
        left: BinaryExpression[198,218] operator="*"
          left: Identifier[198,199] name="y"
          right: CallExpression[202,218]
            callee: MemberExpression[202,210]
              object: Identifier[202,206] name="Math"
              property: Identifier[207,210] name="pow"
            arguments[0]: Identifier[211,212] name="a"
            arguments[1]: Literal[214,217] value=0.5 raw="0.5"
        right: CallExpression[221,238]
          callee: MemberExpression[221,229]
            object: Identifier[221,225] name="Math"
            property: Identifier[226,229] name="pow"
          arguments[0]: Identifier[230,231] name="a"
          arguments[1]: Literal[233,237] value=1e-7 raw="1e-7"
  body[5]: ExpressionStatement[240,268]
    expression: CallExpression[240,267]
      callee: MemberExpression[240,248]
        object: Identifier[240,244] name="Math"
        property: Identifier[245,248] name="pow"
      arguments[0]: ObjectExpression[249,263]
        properties: Property[251,261] kind="init"
          key: Identifier[251,258] name="valueOf"
          value: Identifier[260,261] name="f"
      arguments[1]: Literal[265,266] value=2 raw="2"
  body[6]: ExpressionStatement[269,289]
    expression: AssignmentExpression[269,288] operator="="
      left: Identifier[269,270] name="x"
      right: CallExpression[273,288]
        callee: MemberExpression[273,281]
          object: Identifier[273,277] name="Math"
          property: Identifier[278,281] name="pow"
        arguments[0]: Literal[282,284] value=2n raw="2n"
        arguments[1]: Identifier[286,287] name="b"
  body[7]: FunctionDeclaration[290,334]
    id: Identifier[299,300] name="f"
    params: Identifier[301,305] name="Math"
    body: BlockStatement[307,334]
      body: ReturnStatement[310,332]
        argument: CallExpression[317,331]
          callee: MemberExpression[317,325]
            object: Identifier[317,321] name="Math"
            property: Identifier[322,325] name="pow"
          arguments[0]: Identifier[326,327] name="a"
          arguments[1]: Literal[329,330] value=2 raw="2"
  body[8]: ExpressionStatement[335,391]
    expression: AssignmentExpression[335,390] operator="="
      left: Identifier[335,336] name="x"
      right: ArrayExpression[339,390]
        elements[0]: CallExpression[340,354]
          callee: MemberExpression[340,348]
            object: Identifier[340,344] name="Math"
            property: Identifier[345,348] name="pow"
          arguments[0]: Literal[349,350] value=2 raw="2"
          arguments[1]: Literal[352,353] value=3 raw="3"
        elements[1]: CallExpression[356,372]
          callee: MemberExpression[356,364]
            object: Identifier[356,360] name="Math"
            property: Identifier[361,364] name="pow"
          arguments[0]: Literal[365,366] value=2 raw="2"
          arguments[1]: Literal[368,371] value=0.5 raw="0.5"
        elements[2]: CallExpression[374,389]
          callee: MemberExpression[374,382]
            object: Identifier[374,378] name="Math"
            property: Identifier[379,382] name="pow"
          arguments[0]: UnaryExpression[383,385] prefix operator="-"
            argument: Literal[384,385] value=2 raw="2"
          arguments[1]: Literal[387,388] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
x = [Math.pow(a, 3), Math.pow(2, b), Math.pow(a, b), Math.pow(a + b, 2)];
x = -Math.pow(a, 2);
x = Math.pow(a, 2).toFixed();
x = Math.pow(-a, 2) + Math.pow(2, -a) + Math.pow(Math.pow(a, 2), 2);
x = y * Math.pow(a, .5) + Math.pow(a, 1e-7);
Math.pow({ valueOf: f }, 2);
x = Math.pow(2n, b);
function f(Math) {
  return Math.pow(a, 2);
}
x = [Math.pow(2, 3), Math.pow(2, .5), Math.pow(-2, 3)];
```

## prints {"mode":"minify"}: code

```
x=[Math.pow(a,3),Math.pow(2,b),Math.pow(a,b),Math.pow(a+b,2)];x=-Math.pow(a,2);x=Math.pow(a,2).toFixed();x=Math.pow(-a,2)+Math.pow(2,-a)+Math.pow(Math.pow(a,2),2);x=y*Math.pow(a,.5)+Math.pow(a,1e-7);Math.pow({valueOf:f},2);x=Math.pow(2n,b);function f(Math){return Math.pow(a,2)}x=[Math.pow(2,3),Math.pow(2,.5),Math.pow(-2,3)];
```

## prints {"mode":"minify","compress":{"toplevel":false,"ecma":2020},"mangle":false,"ecma":2020}: code

```
x=[a**3,2**b,Math.pow(a,b),(a+b)**2],x=-(a**2),x=(a**2).toFixed(),x=(-a)**2+2**-a+(a**2)**2,x=y*a**.5+a**1e-7,({valueOf:f})**2,x=Math.pow(2n,b);function f(Math){return Math.pow(a,2)}x=[8,2**.5,(-2)**3];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
x=[Math.pow(a,3),Math.pow(2,b),Math.pow(a,b),Math.pow(a+b,2)],x=-Math.pow(a,2),x=Math.pow(a,2).toFixed(),x=Math.pow(-a,2)+Math.pow(2,-a)+Math.pow(Math.pow(a,2),2),x=y*Math.pow(a,.5)+Math.pow(a,1e-7),Math.pow({valueOf:f},2),x=Math.pow(2n,b);function f(Math){return Math.pow(a,2)}x=[Math.pow(2,3),Math.pow(2,.5),Math.pow(-2,3)];
```

## prints {"mode":"copy"}: code

```
x = [Math.pow(a, 3), Math.pow(2, b), Math.pow(a, b), Math.pow(a + b, 2)];
x = -Math.pow(a, 2);
x = Math.pow(a, 2).toFixed();
x = Math.pow(-a, 2) + Math.pow(2, -a) + Math.pow(Math.pow(a, 2), 2);
x = y * Math.pow(a, 0.5) + Math.pow(a, 1e-7);
Math.pow({ valueOf: f }, 2);
x = Math.pow(2n, b);
function f(Math) {
	return Math.pow(a, 2);
}
x = [Math.pow(2, 3), Math.pow(2, 0.5), Math.pow(-2, 3)];

```
