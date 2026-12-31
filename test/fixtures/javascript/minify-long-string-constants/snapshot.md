## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] string[13,19|14,18]="PASS" ;[19,20] const[21,26] name[27,38] =[39,40] string[41,71|42,70]="a value longer than its name" ;[71,72] const[73,78] name[79,86] =[87,88] null[89,93] ;[93,94] ([95,96] function[96,104] ([105,106] name[106,109] )[109,110] {[111,112] var[114,117] name[118,125] =[126,127] string[128,166|129,165]="abcdefghijklmnopqrstuvwxyz0123456789" ;[166,167] var[169,172] name[173,179] =[180,181] string[182,185|183,184]="[" +/-[186,187] name[188,195] +/-[196,197] string[198,201|199,200]="]" ;[201,202] var[204,207] name[208,214] =[215,216] string[217,222|218,221]="(?:" +/-[223,224] name[225,231] +/-[232,233] string[234,237|235,236]="|" +/-[238,239] name[240,247] +/-[248,249] string[250,253|251,252]=")" ;[253,254] var[256,259] name[260,264] =[265,266] string[267,270|268,269]="^" +/-[271,272] name[273,279] +/-[280,281] string[282,285|283,284]="$" ;[285,286] var[288,291] name[292,297] =[298,299] string[300,303|301,302]="x" +/-[304,305] name[306,313] +/-[314,315] num[316,317] +/-[318,319] name[320,327] ;[327,328] var[330,333] name[334,339] =[340,341] string[342,345|343,344]="<" +/-[346,347] [[348,349] name[349,356] ,[356,357] name[358,364] ,[364,365] string[366,369|367,368]="$" ][369,370] .[370,371] name[371,375] ([375,376] string[376,379|377,378]="|" )[379,380] +/-[381,382] string[383,386|384,385]=">" ;[386,387] var[389,392] name[393,400] =[401,402] string[403,406|404,405]="~" +/-[407,408] name[409,416] +/-[417,418] ([419,420] name[420,426] +/-[427,428] string[429,432|430,431]=";" +/-[433,434] name[435,441] )[441,442] ;[442,443] name[445,448] ([448,449] name[449,456] ,[456,457] name[458,465] )[465,466] ;[466,467] name[469,472] ([472,473] name[473,480] ,[480,481] name[482,489] ,[489,490] name[491,497] ,[497,498] name[499,505] ,[505,506] name[507,513] ,[513,514] name[515,521] )[521,522] ;[522,523] name[525,528] ([528,529] name[529,535] ([535,536] name[536,540] )[540,541] .[541,542] name[542,546] ([546,547] name[547,554] )[554,555] ,[555,556] name[557,562] ,[562,563] name[564,569] ,[569,570] name[571,576] ,[576,577] string[578,581|579,580]="(" +/-[582,583] ([584,585] name[585,592] +/-[593,594] string[595,598|596,597]="-" )[598,599] +/-[600,601] name[602,608] +/-[609,610] string[611,614|612,613]=")" )[614,615] ;[615,616] name[618,621] ([621,622] string[622,625|623,624]="[" +/-[626,627] [[628,629] num[629,630] ,[630,631] num[632,633] ][633,634] .[634,635] name[635,639] ([639,640] string[640,642|641,641]="" )[642,643] +/-[644,645] string[646,649|647,648]="]" ,[649,650] string[651,654|652,653]="<" +/-[655,656] name[657,664] .[664,665] name[665,671] +/-[672,673] string[674,677|675,676]=">" )[677,678] ;[678,679] }[680,681] )[681,682] ([682,683] name[683,690] .[690,691] name[691,694] )[694,695] ;[695,696] name[697,704] .[704,705] name[705,708] ([708,709] name[709,713] )[713,714] ;[714,715] name[716,723] .[723,724] name[724,727] ([727,728] name[728,739] )[739,740] ;[740,741] name[742,749] .[749,750] name[750,753] ([753,754] name[754,761] )[761,762] ;[762,763] end=764
```

## parses: tree

```
Program[0,764] sourceType="module"
  body[0]: VariableDeclaration[0,20] kind="const"
    declarations: VariableDeclarator[6,19]
      id: Identifier[6,10] name="kept"
      init: Literal[13,19] value="PASS" raw="\"PASS\""
  body[1]: VariableDeclaration[21,72] kind="const"
    declarations: VariableDeclarator[27,71]
      id: Identifier[27,38] name="longer_name"
      init: Literal[41,71] value="a value longer than its name" raw="\"a value longer than its name\""
  body[2]: VariableDeclaration[73,94] kind="const"
    declarations: VariableDeclarator[79,93]
      id: Identifier[79,86] name="nothing"
      init: Literal[89,93] raw="null"
  body[3]: ExpressionStatement[95,696]
    expression: CallExpression[95,695]
      callee: FunctionExpression[96,681]
        params: Identifier[106,109] name="log"
        body: BlockStatement[111,681]
          body[0]: VariableDeclaration[114,167] kind="var"
            declarations: VariableDeclarator[118,166]
              id: Identifier[118,125] name="letters"
              init: Literal[128,166] value="abcdefghijklmnopqrstuvwxyz0123456789" raw="\"abcdefghijklmnopqrstuvwxyz0123456789\""
          body[1]: VariableDeclaration[169,202] kind="var"
            declarations: VariableDeclarator[173,201]
              id: Identifier[173,179] name="digits"
              init: BinaryExpression[182,201] operator="+"
                left: BinaryExpression[182,195] operator="+"
                  left: Literal[182,185] value="[" raw="\"[\""
                  right: Identifier[188,195] name="letters"
                right: Literal[198,201] value="]" raw="\"]\""
          body[2]: VariableDeclaration[204,254] kind="var"
            declarations: VariableDeclarator[208,253]
              id: Identifier[208,214] name="either"
              init: BinaryExpression[217,253] operator="+"
                left: BinaryExpression[217,247] operator="+"
                  left: BinaryExpression[217,237] operator="+"
                    left: BinaryExpression[217,231] operator="+"
                      left: Literal[217,222] value="(?:" raw="\"(?:\""
                      right: Identifier[225,231] name="digits"
                    right: Literal[234,237] value="|" raw="\"|\""
                  right: Identifier[240,247] name="letters"
                right: Literal[250,253] value=")" raw="\")\""
          body[3]: VariableDeclaration[256,286] kind="var"
            declarations: VariableDeclarator[260,285]
              id: Identifier[260,264] name="once"
              init: BinaryExpression[267,285] operator="+"
                left: BinaryExpression[267,279] operator="+"
                  left: Literal[267,270] value="^" raw="\"^\""
                  right: Identifier[273,279] name="either"
                right: Literal[282,285] value="$" raw="\"$\""
          body[4]: VariableDeclaration[288,328] kind="var"
            declarations: VariableDeclarator[292,327]
              id: Identifier[292,297] name="mixed"
              init: BinaryExpression[300,327] operator="+"
                left: BinaryExpression[300,317] operator="+"
                  left: BinaryExpression[300,313] operator="+"
                    left: Literal[300,303] value="x" raw="\"x\""
                    right: Identifier[306,313] name="letters"
                  right: Literal[316,317] value=1 raw="1"
                right: Identifier[320,327] name="letters"
          body[5]: VariableDeclaration[330,387] kind="var"
            declarations: VariableDeclarator[334,386]
              id: Identifier[334,339] name="parts"
              init: BinaryExpression[342,386] operator="+"
                left: BinaryExpression[342,380] operator="+"
                  left: Literal[342,345] value="<" raw="\"<\""
                  right: CallExpression[348,380]
                    callee: MemberExpression[348,375]
                      object: ArrayExpression[348,370]
                        elements[0]: Identifier[349,356] name="letters"
                        elements[1]: Identifier[358,364] name="digits"
                        elements[2]: Literal[366,369] value="$" raw="\"$\""
                      property: Identifier[371,375] name="join"
                    arguments: Literal[376,379] value="|" raw="\"|\""
                right: Literal[383,386] value=">" raw="\">\""
          body[6]: VariableDeclaration[389,443] kind="var"
            declarations: VariableDeclarator[393,442]
              id: Identifier[393,400] name="several"
              init: BinaryExpression[403,442] operator="+"
                left: BinaryExpression[403,416] operator="+"
                  left: Literal[403,406] value="~" raw="\"~\""
                  right: Identifier[409,416] name="letters"
                right: BinaryExpression[420,441] operator="+"
                  left: BinaryExpression[420,432] operator="+"
                    left: Identifier[420,426] name="digits"
                    right: Literal[429,432] value=";" raw="\";\""
                  right: Identifier[435,441] name="either"
          body[7]: ExpressionStatement[445,467]
            expression: CallExpression[445,466]
              callee: Identifier[445,448] name="log"
              arguments[0]: Identifier[449,456] name="several"
              arguments[1]: Identifier[458,465] name="several"
          body[8]: ExpressionStatement[469,523]
            expression: CallExpression[469,522]
              callee: Identifier[469,472] name="log"
              arguments[0]: Identifier[473,480] name="letters"
              arguments[1]: Identifier[482,489] name="letters"
              arguments[2]: Identifier[491,497] name="digits"
              arguments[3]: Identifier[499,505] name="digits"
              arguments[4]: Identifier[507,513] name="either"
              arguments[5]: Identifier[515,521] name="either"
          body[9]: ExpressionStatement[525,616]
            expression: CallExpression[525,615]
              callee: Identifier[525,528] name="log"
              arguments[0]: CallExpression[529,555]
                callee: MemberExpression[529,546]
                  object: CallExpression[529,541]
                    callee: Identifier[529,535] name="RegExp"
                    arguments: Identifier[536,540] name="once"
                  property: Identifier[542,546] name="test"
                arguments: Identifier[547,554] name="letters"
              arguments[1]: Identifier[557,562] name="mixed"
              arguments[2]: Identifier[564,569] name="parts"
              arguments[3]: Identifier[571,576] name="parts"
              arguments[4]: BinaryExpression[578,614] operator="+"
                left: BinaryExpression[578,608] operator="+"
                  left: BinaryExpression[578,599] operator="+"
                    left: Literal[578,581] value="(" raw="\"(\""
                    right: BinaryExpression[585,598] operator="+"
                      left: Identifier[585,592] name="letters"
                      right: Literal[595,598] value="-" raw="\"-\""
                  right: Identifier[602,608] name="digits"
                right: Literal[611,614] value=")" raw="\")\""
          body[10]: ExpressionStatement[618,679]
            expression: CallExpression[618,678]
              callee: Identifier[618,621] name="log"
              arguments[0]: BinaryExpression[622,649] operator="+"
                left: BinaryExpression[622,643] operator="+"
                  left: Literal[622,625] value="[" raw="\"[\""
                  right: CallExpression[628,643]
                    callee: MemberExpression[628,639]
                      object: ArrayExpression[628,634]
                        elements[0]: Literal[629,630] value=1 raw="1"
                        elements[1]: Literal[632,633] value=2 raw="2"
                      property: Identifier[635,639] name="join"
                    arguments: Literal[640,642] raw="\"\""
                right: Literal[646,649] value="]" raw="\"]\""
              arguments[1]: BinaryExpression[651,677] operator="+"
                left: BinaryExpression[651,671] operator="+"
                  left: Literal[651,654] value="<" raw="\"<\""
                  right: MemberExpression[657,671]
                    object: Identifier[657,664] name="letters"
                    property: Identifier[665,671] name="length"
                right: Literal[674,677] value=">" raw="\">\""
      arguments: MemberExpression[683,694]
        object: Identifier[683,690] name="console"
        property: Identifier[691,694] name="log"
  body[4]: ExpressionStatement[697,715]
    expression: CallExpression[697,714]
      callee: MemberExpression[697,708]
        object: Identifier[697,704] name="console"
        property: Identifier[705,708] name="log"
      arguments: Identifier[709,713] name="kept"
  body[5]: ExpressionStatement[716,741]
    expression: CallExpression[716,740]
      callee: MemberExpression[716,727]
        object: Identifier[716,723] name="console"
        property: Identifier[724,727] name="log"
      arguments: Identifier[728,739] name="longer_name"
  body[6]: ExpressionStatement[742,763]
    expression: CallExpression[742,762]
      callee: MemberExpression[742,753]
        object: Identifier[742,749] name="console"
        property: Identifier[750,753] name="log"
      arguments: Identifier[754,761] name="nothing"
```

## prints {"mode":"beautify"}: code

```
const kept = "PASS";
const longer_name = "a value longer than its name";
const nothing = null;
(
  function (log) {
    var letters = "abcdefghijklmnopqrstuvwxyz0123456789";
    var digits = "[" + letters + "]";
    var either = "(?:" + digits + "|" + letters + ")";
    var once = "^" + either + "$";
    var mixed = "x" + letters + 1 + letters;
    var parts = "<" + [letters, digits, "$"].join("|") + ">";
    var several = "~" + letters + (digits + ";" + either);
    log(several, several);
    log(letters, letters, digits, digits, either, either);
    log(
      RegExp(once).test(letters),
      mixed,
      parts,
      parts,
      "(" + (letters + "-") + digits + ")"
    );
    log("[" + [1, 2].join("") + "]", "<" + letters.length + ">");
  }
)(console.log);
console.log(kept);
console.log(longer_name);
console.log(nothing);
```

## prints {"mode":"minify"}: code

```
const kept="PASS";const longer_name="a value longer than its name";const nothing=null;(function(log){var letters="abcdefghijklmnopqrstuvwxyz0123456789";var digits="["+letters+"]";var either="(?:"+digits+"|"+letters+")";var once="^"+either+"$";var mixed="x"+letters+1+letters;var parts="<"+[letters,digits,"$"].join("|")+">";var several="~"+letters+(digits+";"+either);log(several,several);log(letters,letters,digits,digits,either,either);log(RegExp(once).test(letters),mixed,parts,parts,"("+(letters+"-")+digits+")");log("["+[1,2].join("")+"]","<"+letters.length+">")})(console.log);console.log(kept);console.log(longer_name);console.log(nothing);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
const kept="PASS",longer_name="a value longer than its name",nothing=null;!function(log){var letters="abcdefghijklmnopqrstuvwxyz0123456789",digits="["+letters+"]",either="(?:"+digits+"|"+letters+")",once="^"+either+"$",mixed="x"+letters+1+letters,parts="<"+[letters,digits,"$"].join("|")+">",several="~"+letters+(digits+";"+either);log(several,several),log(letters,letters,digits,digits,either,either),log(RegExp(once).test(letters),mixed,parts,parts,"("+(letters+"-")+digits+")"),log("[12]","<36>")}(console.log),console.log("PASS"),console.log("a value longer than its name"),console.log(null);
```

## prints {"mode":"copy"}: code

```
const kept = "PASS";
const longer_name = "a value longer than its name";
const nothing = null;
(function (log) {
	var letters = "abcdefghijklmnopqrstuvwxyz0123456789";
	var digits = "[" + letters + "]";
	var either = "(?:" + digits + "|" + letters + ")";
	var once = "^" + either + "$";
	var mixed = "x" + letters + 1 + letters;
	var parts = "<" + [letters, digits, "$"].join("|") + ">";
	var several = "~" + letters + (digits + ";" + either);
	log(several, several);
	log(letters, letters, digits, digits, either, either);
	log(RegExp(once).test(letters), mixed, parts, parts, "(" + (letters + "-") + digits + ")");
	log("[" + [1, 2].join("") + "]", "<" + letters.length + ">");
})(console.log);
console.log(kept);
console.log(longer_name);
console.log(nothing);

```
