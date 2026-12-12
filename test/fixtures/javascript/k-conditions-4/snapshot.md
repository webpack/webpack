## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] )[15,16] {[17,18] if[20,22] ([23,24] name[24,25] ==/!=/===/!==[26,28] null[29,33] )[33,34] name[35,36] .[36,37] name[37,38] ([38,39] )[39,40] ;[40,41] if[43,45] ([46,47] name[47,48] ==/!=/===/!==[49,51] null[52,56] )[56,57] ;[57,58] else[60,64] name[65,66] ([66,67] )[67,68] ;[68,69] if[71,73] ([74,75] null[75,79] ==/!=/===/!==[80,82] name[83,84] .[84,85] name[85,86] )[86,87] {[88,89] name[92,93] .[93,94] name[94,95] =[96,97] name[98,99] ;[99,100] name[103,104] =[105,106] num[107,108] ;[108,109] }[111,112] if[114,116] ([117,118] name[118,119] ==/!=/===/!==[120,122] null[123,127] )[127,128] name[129,130] =[131,132] name[133,134] ?[135,136] num[137,138] :[139,140] num[141,142] ;[142,143] if[145,147] ([148,149] name[149,150] ==/!=/===/!==[151,153] null[154,158] )[158,159] if[160,162] ([163,164] name[164,165] )[165,166] name[167,168] ([168,169] )[169,170] ;[170,171] else[173,177] name[178,179] ([179,180] )[180,181] ;[181,182] if[184,186] ([187,188] name[188,189] ==/!=/===/!==[190,192] null[193,197] )[197,198] {[199,200] name[203,204] ([204,205] )[205,206] ;[206,207] if[210,212] ([213,214] name[214,215] )[215,216] name[217,218] ([218,219] )[219,220] ;[220,221] }[223,224] if[226,228] ([229,230] name[230,231] ([231,232] )[232,233] ==/!=/===/!==[234,236] null[237,241] )[241,242] name[243,244] ([244,245] )[245,246] ;[246,247] return[249,255] name[256,257] ;[257,258] }[259,260] end=261
```

## parses: tree

```
Program[0,261] sourceType="module"
  body: FunctionDeclaration[0,260]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[14,15] name="b"
    body: BlockStatement[17,260]
      body[0]: IfStatement[20,41]
        test: BinaryExpression[24,33] operator="=="
          left: Identifier[24,25] name="a"
          right: Literal[29,33] raw="null"
        consequent: ExpressionStatement[35,41]
          expression: CallExpression[35,40]
            callee: MemberExpression[35,38]
              object: Identifier[35,36] name="a"
              property: Identifier[37,38] name="b"
      body[1]: IfStatement[43,69]
        test: BinaryExpression[47,56] operator="!="
          left: Identifier[47,48] name="a"
          right: Literal[52,56] raw="null"
        consequent: EmptyStatement[57,58]
        alternate: ExpressionStatement[65,69]
          expression: CallExpression[65,68]
            callee: Identifier[65,66] name="b"
      body[2]: IfStatement[71,112]
        test: BinaryExpression[75,86] operator="=="
          left: Literal[75,79] raw="null"
          right: MemberExpression[83,86]
            object: Identifier[83,84] name="a"
            property: Identifier[85,86] name="c"
        consequent: BlockStatement[88,112]
          body[0]: ExpressionStatement[92,100]
            expression: AssignmentExpression[92,99] operator="="
              left: MemberExpression[92,95]
                object: Identifier[92,93] name="a"
                property: Identifier[94,95] name="c"
              right: Identifier[98,99] name="b"
          body[1]: ExpressionStatement[103,109]
            expression: AssignmentExpression[103,108] operator="="
              left: Identifier[103,104] name="b"
              right: Literal[107,108] value=0 raw="0"
      body[3]: IfStatement[114,143]
        test: BinaryExpression[118,127] operator="=="
          left: Identifier[118,119] name="a"
          right: Literal[123,127] raw="null"
        consequent: ExpressionStatement[129,143]
          expression: AssignmentExpression[129,142] operator="="
            left: Identifier[129,130] name="b"
            right: ConditionalExpression[133,142]
              test: Identifier[133,134] name="a"
              consequent: Literal[137,138] value=1 raw="1"
              alternate: Literal[141,142] value=2 raw="2"
      body[4]: IfStatement[145,182]
        test: BinaryExpression[149,158] operator="=="
          left: Identifier[149,150] name="a"
          right: Literal[154,158] raw="null"
        consequent: IfStatement[160,182]
          test: Identifier[164,165] name="b"
          consequent: ExpressionStatement[167,171]
            expression: CallExpression[167,170]
              callee: Identifier[167,168] name="a"
          alternate: ExpressionStatement[178,182]
            expression: CallExpression[178,181]
              callee: Identifier[178,179] name="b"
      body[5]: IfStatement[184,224]
        test: BinaryExpression[188,197] operator="=="
          left: Identifier[188,189] name="a"
          right: Literal[193,197] raw="null"
        consequent: BlockStatement[199,224]
          body[0]: ExpressionStatement[203,207]
            expression: CallExpression[203,206]
              callee: Identifier[203,204] name="b"
          body[1]: IfStatement[210,221]
            test: Identifier[214,215] name="a"
            consequent: ExpressionStatement[217,221]
              expression: CallExpression[217,220]
                callee: Identifier[217,218] name="b"
      body[6]: IfStatement[226,247]
        test: BinaryExpression[230,241] operator="=="
          left: CallExpression[230,233]
            callee: Identifier[230,231] name="a"
          right: Literal[237,241] raw="null"
        consequent: ExpressionStatement[243,247]
          expression: CallExpression[243,246]
            callee: Identifier[243,244] name="b"
      body[7]: ReturnStatement[249,258]
        argument: Identifier[256,257] name="b"
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  if (a == null) a.b();
  if (a != null) ; else b();
  if (null == a.c) {
    a.c = b;
    b = 0;
  }
  if (a == null) b = a ? 1 : 2;
  if (a == null) if (b) a(); else b();
  if (a == null) {
    b();
    if (a) b();
  }
  if (a() == null) b();
  return b;
}
```

## prints {"mode":"minify"}: code

```
function f(a,b){if(a==null)a.b();if(a!=null);else b();if(null==a.c){a.c=b;b=0}if(a==null)b=a?1:2;if(a==null)if(b)a();else b();if(a==null){b();if(a)b()}if(a()==null)b();return b}
```

## prints {"mode":"minify","compress":{"toplevel":false,"ecma":2020},"mangle":false,"ecma":2020}: code

```
function f(a,b){a??a.b(),a??b(),a.c??(a.c=b,b=0),a??(b=a?1:2),a??(b?a():b());if(a==null){b();if(a)b()}if(a()==null)b();return b}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function f(a,b){if(a==null)a.b();if(a==null)b();if(null==a.c)a.c=b,b=0;if(a==null)b=a?1:2;if(a==null)b?a():b();if(a==null){b();if(a)b()}if(a()==null)b();return b}
```

## prints {"mode":"copy"}: code

```
function f(a, b) {
	if (a == null) a.b();
	if (a != null);
	else b();
	if (null == a.c) {
		a.c = b;
		b = 0;
	}
	if (a == null) b = a ? 1 : 2;
	if (a == null) if (b) a();
	else b();
	if (a == null) {
		b();
		if (a) b();
	}
	if (a() == null) b();
	return b;
}

```
