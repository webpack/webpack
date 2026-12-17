## tokenizes: tokens

```
if[0,2] ([3,4] num[4,5] )[5,6] comment[7,12|9,12|7,9]// {[13,14] false[17,22] }[23,24] comment[25,35|27,35|25,27]// else[36,40] if[41,43] ([44,45] num[45,46] )[46,47] true[50,54] comment[55,63|57,63|55,57]// comment[64,70|66,70|64,66]// comment[71,79|73,79|71,73]// else[80,84] if[85,87] ([88,89] num[89,90] )[90,91] comment[94,113|96,113|94,96]// true[116,120] comment[121,129|123,129|121,123]// else[130,134] if[135,137] ([138,139] num[139,140] )[140,141] {[142,143] comment[146,176|148,176|146,148]// }[177,178] comment[179,189|181,189|179,181]// else[190,194] {[195,196] }[197,198] if[200,202] ([203,204] num[204,205] )[205,206] comment[207,217|209,217|207,209]// true[218,222] if[224,226] ([227,228] num[228,229] )[229,230] comment[231,241|233,241|231,233]// {[242,243] true[243,247] }[247,248] else[249,253] if[254,256] ([257,258] num[258,259] )[259,260] comment[261,271|263,271|261,263]// true[272,276] else[277,281] comment[282,292|284,292|282,284]// {[293,294] true[294,298] }[298,299] if[301,303] ([304,305] num[305,306] )[306,307] comment[308,318|310,318|308,310]// comment[319,329|321,329|319,321]// {[330,331] true[331,335] }[335,336] else[337,341] if[342,344] ([345,346] num[346,347] )[347,348] comment[349,359|351,359|349,351]// comment[360,370|362,370|360,362]// true[371,375] else[376,380] comment[381,391|383,391|381,383]// comment[392,402|394,402|392,394]// {[403,404] true[404,408] }[408,409] if[411,413] ([414,415] num[415,417] )[417,418] comment[419,432|421,430|419,421]/* comment[433,443|435,443|433,435]// {[444,445] true[445,449] }[449,450] else[451,455] if[456,458] ([459,460] num[460,462] )[462,463] comment[464,477|466,475|464,466]/* true[478,482] else[483,487] if[488,490] ([491,492] num[492,494] )[494,495] comment[496,531|498,531|496,498]// true[532,536] else[537,541] if[542,544] ([545,546] num[546,548] )[548,549] comment[550,563|552,561|550,552]/* comment[564,577|566,575|564,566]/* comment[578,588|580,588|578,580]// true[589,593] else[594,598] comment[599,612|601,610|599,601]/* {[613,614] true[614,618] }[618,619] if[621,623] ([624,625] num[625,627] )[627,628] comment[629,641|631,641|629,631]// comment[642,657|644,655|642,644]/* comment[658,670|660,670|658,660]// {[671,672] true[672,676] }[676,677] else[678,682] if[683,685] ([686,687] num[687,689] )[689,690] comment[691,701|693,701|691,693]// comment[702,715|704,713|702,704]/* comment[716,729|718,727|716,718]/* comment[730,740|732,740|730,732]// true[741,745] end=746
```

## parses: tree

```
Program[0,746] sourceType="module"
  body[0]: IfStatement[0,198]
    test: Literal[4,5] value=1 raw="1"
    consequent: BlockStatement[13,24]
      body: ExpressionStatement[17,22]
        expression: Literal[17,22] value=false raw="false"
    alternate: IfStatement[41,198]
      test: Literal[45,46] value=2 raw="2"
      consequent: ExpressionStatement[50,54]
        expression: Literal[50,54] value=true raw="true"
      alternate: IfStatement[85,198]
        test: Literal[89,90] value=3 raw="3"
        consequent: ExpressionStatement[116,120]
          expression: Literal[116,120] value=true raw="true"
        alternate: IfStatement[135,198]
          test: Literal[139,140] value=4 raw="4"
          consequent: BlockStatement[142,178]
          alternate: BlockStatement[195,198]
  body[1]: IfStatement[200,222]
    test: Literal[204,205] value=5 raw="5"
    consequent: ExpressionStatement[218,222]
      expression: Literal[218,222] value=true raw="true"
  body[2]: IfStatement[224,299]
    test: Literal[228,229] value=6 raw="6"
    consequent: BlockStatement[242,248]
      body: ExpressionStatement[243,247]
        expression: Literal[243,247] value=true raw="true"
    alternate: IfStatement[254,299]
      test: Literal[258,259] value=7 raw="7"
      consequent: ExpressionStatement[272,276]
        expression: Literal[272,276] value=true raw="true"
      alternate: BlockStatement[293,299]
        body: ExpressionStatement[294,298]
          expression: Literal[294,298] value=true raw="true"
  body[3]: IfStatement[301,409]
    test: Literal[305,306] value=8 raw="8"
    consequent: BlockStatement[330,336]
      body: ExpressionStatement[331,335]
        expression: Literal[331,335] value=true raw="true"
    alternate: IfStatement[342,409]
      test: Literal[346,347] value=9 raw="9"
      consequent: ExpressionStatement[371,375]
        expression: Literal[371,375] value=true raw="true"
      alternate: BlockStatement[403,409]
        body: ExpressionStatement[404,408]
          expression: Literal[404,408] value=true raw="true"
  body[4]: IfStatement[411,619]
    test: Literal[415,417] value=10 raw="10"
    consequent: BlockStatement[444,450]
      body: ExpressionStatement[445,449]
        expression: Literal[445,449] value=true raw="true"
    alternate: IfStatement[456,619]
      test: Literal[460,462] value=11 raw="11"
      consequent: ExpressionStatement[478,482]
        expression: Literal[478,482] value=true raw="true"
      alternate: IfStatement[488,619]
        test: Literal[492,494] value=12 raw="12"
        consequent: ExpressionStatement[532,536]
          expression: Literal[532,536] value=true raw="true"
        alternate: IfStatement[542,619]
          test: Literal[546,548] value=13 raw="13"
          consequent: ExpressionStatement[589,593]
            expression: Literal[589,593] value=true raw="true"
          alternate: BlockStatement[613,619]
            body: ExpressionStatement[614,618]
              expression: Literal[614,618] value=true raw="true"
  body[5]: IfStatement[621,745]
    test: Literal[625,627] value=14 raw="14"
    consequent: BlockStatement[671,677]
      body: ExpressionStatement[672,676]
        expression: Literal[672,676] value=true raw="true"
    alternate: IfStatement[683,745]
      test: Literal[687,689] value=15 raw="15"
      consequent: ExpressionStatement[741,745]
        expression: Literal[741,745] value=true raw="true"
```

## prints {"mode":"beautify"}: code

```
if (1) {
  false;
} else if (2) true; else if (3) true; else if (4) {} else {}

if (5) true;

if (6) {
  true;
} else if (7) true; else {
  true;
}

if (8) {
  true;
} else if (9) true; else {
  true;
}

if (10) {
  true;
} else if (11) true; else if (12) true; else if (13) true; else {
  true;
}

if (14) {
  true;
} else if (15) true;
```

## prints {"mode":"minify"}: code

```
if(1){false}else if(2)true;else if(3)true;else if(4){}else{}if(5)true;if(6){true}else if(7)true;else{true}if(8){true}else if(9)true;else{true}if(10){true}else if(11)true;else if(12)true;else if(13)true;else{true}if(14){true}else if(15)true;
```

## prints {"mode":"copy"}: code

```
if (1)
// 11
{
  false
}
// comment
else if (2)
  true
// multi
// ple
// lines
else if (3)
  // existing comment
  true
// okay?
else if (4) {
  // empty with existing comment
}
// comment
else {
}

if (5) // comment
true

if (6) // comment
{true}
else if (7) // comment
true
else // comment
{true}

if (8) // comment
// comment
{true}
else if (9) // comment
// comment
true
else // comment
// comment
{true}

if (10) /* comment */ // comment
{true}
else if (11) /* comment */
true
else if (12) // comment /* comment */ // comment
true
else if (13) /* comment */ /* comment */ // comment
true
else /* comment */
{true}

if (14) // comment 1
/* comment 2 */
// comment 3
{true}
else if (15) // comment
/* comment */
/* comment */ // comment
true

```
