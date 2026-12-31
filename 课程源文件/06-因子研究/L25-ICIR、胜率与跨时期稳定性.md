# L25 ICIR、胜率与跨时期稳定性

<section class="cor-daily" aria-labelledby="icir-mean-stability">
<h2 id="icir-mean-stability">ICIR：同样的平均 IC，谁更稳定？</h2>
<p class="cor-date">2026-12-31 · 约 7 分钟</p>
<p>上一课 L24 的小练习答案为 0.9。单期 Rank IC 衡量同一天因子排名与随后收益排名的关系。今天把各观察日算出的 Rank IC 沿时间排列，研究排序能力是否持续。以下数据均为虚构教学示例，不承诺收益。</p>
<h3 id="icir-weekly-comparison">1. 四周同均值，表现却不同</h3>
<p>固定事先设定的股票池规则、打分时点和持有期，每周在同一有效股票截面计算因子排名和随后一周收益排名的相关性。各周未来收益窗口不重叠。得到两组示例：</p>
<div class="table-wrap"><table><thead><tr><th>因子</th><th>第1周</th><th>第2周</th><th>第3周</th><th>第4周</th><th>平均 IC</th></tr></thead><tbody><tr><td>A</td><td>0.02</td><td>0.04</td><td>0.04</td><td>0.06</td><td>0.04</td></tr><tr><td>B</td><td>−0.04</td><td>0.00</td><td>0.08</td><td>0.12</td><td>0.04</td></tr></tbody></table></div>
<p>A 每周都为正，B 的前两周没有正向排序关系，后两周才拉高均值。平均 IC 相同，稳定性并不相同。</p>
<figure class="cor-figure"><a href="../../assets/images/icir-stability-20261231.png" target="_blank" rel="noopener"><img src="../../assets/images/icir-stability-20261231.png" width="1440" height="1000" loading="lazy" alt="A、B 四周 Rank IC 分别为0.02、0.04、0.04、0.06与负0.04、0、0.08、0.12。均值均为0.04；样本标准差分别0.0163和0.0730，未年化 ICIR 2.45和0.55，正 IC 比例100%和50%。" /></a><figcaption>虚线是共同的平均 IC，折线显示不同的跨期波动。点击查看原图。</figcaption></figure>
<h3 id="icir-mean-calculation">2. 计算平均 IC、样本标准差和 ICIR</h3>
<p>把每期 IC 作为一个观测值。公式与此前学过的均值和样本标准差一致，这次不是对收益率求标准差，而是对 IC 求标准差：</p>
<p>$$\overline{IC}=\frac{1}{T}\sum_{t=1}^{T}IC_t,\qquad s(IC)=\sqrt{\frac{\sum_{t=1}^{T}(IC_t-\overline{IC})^2}{T-1}}$$</p>
<p>$$ICIR=\frac{\overline{IC}}{s(IC)}$$</p>
<p>A 的样本标准差是 $\sqrt{0.0008/3}\approx 0.01633$，B 则是 $\sqrt{0.016/3}\approx 0.07303$。因此未年化周频 ICIR 分别为 2.45 和 0.55。A 在这个小样本中更稳定。正 IC 比例另算：A 为 4/4，B 为 2/4；零不计正。</p>
<h3 id="icir-mean-caveats">3. 研究中的误区</h3>
<ul><li>ICIR 不是收益率、交易胜率或显著性证明；四周不足以验证长期有效性。</li><li>若 IC 恒定，样本标准差为零，ICIR 未定义。</li><li>跨频率的未年化 ICIR 不能直接比较；持有期重叠或 IC 自相关时，简单平方根年化不可靠。</li><li>单因子在同一有效股票截面做严格递增 Rank、普通 Z-score 或正比例 Scale 保留排序，不能凭空提升原有 Rank IC；多因子合成和仓位机制可能改变结果。实务应同时检查样本外平均 Rank IC、ICIR、正 IC 比例以及靠前分组的净收益与换手成本。</li></ul>
<p>可在 <a href="#/lab/factor">因子实验室</a> 观察模拟 IC 时间序列、Rank ICIR 和分组收益。</p>
<h3 id="icir-mean-practice">4. 小练习</h3>
<p>因子 C 四周的 Rank IC 是 0.02、0.02、0.06、0.06。计算平均 IC、正 IC 比例和未年化 ICIR。C 比 A 稳定吗？</p>
<details class="callout callout-example" id="icir-mean-answer"><summary>展开参考答案</summary><p>C 的平均 IC 为 0.04，正 IC 比例为 4/4 = 100%。离均值偏差为 −0.02、−0.02、0.02、0.02，平方偏差之和为 0.0016。</p><p>样本标准差为 $\sqrt{0.0016/3}\approx0.02309$，ICIR 为 $0.04/0.02309\approx1.73$。C 比 A 的 2.45 低：在本例中平均 IC 与正 IC 比例相同，但 C 波动更大。四周样本仅说明计算方法，并不证明长期有效。</p></details>
</section>
